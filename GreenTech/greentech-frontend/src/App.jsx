import React, { useState, useEffect } from 'react';
import axios from 'axios';
import LandingPage from './components/LandingPage';
import ShopPage from './components/ShopPage';
import AuthPage from './components/AuthPage';
import CartPage from './components/CartPage';
import ProfilePage from './components/ProfilePage';
import AdminPanel from './components/AdminPanel';
import AiChatWidget from './components/AiChatWidget';

const CATEGORIES = [
  { id: null, name: 'All Products' },
  { id: 1, name: 'Saplings' },
  { id: 2, name: 'Bonsai Trees' },
  { id: 3, name: 'Seeds' },
  { id: 4, name: 'Smart Gadgets' },
  { id: 5, name: 'Fresh Vegetables' },
  { id: 6, name: 'Flower Trees' }
];

export default function App() {
  const [view, setView] = useState(() => {
    const savedView = localStorage.getItem('greentech_view');
    return savedView ? savedView : 'landing';
  });

  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [loggedInUser, setLoggedInUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('greentech_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      console.error("Failed to restore session registry:", error);
      return null;
    }
  });

  const [cartItems, setCartItems] = useState([]);
  useEffect(() => {
    localStorage.setItem('greentech_view', view);
  }, [view]);

  useEffect(() => {
    if (loggedInUser) {
      localStorage.setItem('greentech_user', JSON.stringify(loggedInUser));
    } else {
      localStorage.removeItem('greentech_user');
    }
  }, [loggedInUser]);

  const fetchInventoryFromBackend = () => {
    const url = selectedCategory 
      ? `http://localhost:8080/api/products?categoryId=${selectedCategory}`
      : 'http://localhost:8080/api/products';

    axios.get(url)
      .then(res => setProducts(res.data))
      .catch(err => console.error("Database connection failure:", err));
  };

  useEffect(() => {
    fetchInventoryFromBackend();
  }, [selectedCategory]);

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
    alert(`${product.name} has been added to your cart!`);
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) { removeFromCart(id); return; }
    setCartItems(prevItems => prevItems.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
  };

  const removeFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const cartBadgeCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleCategoryClickFromHome = (categoryId) => {
    setSelectedCategory(categoryId);
    setView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isAdmin = loggedInUser && (loggedInUser.username === 'admin' || loggedInUser.role === 'ADMIN');

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans antialiased">
      
      <header className="bg-white/95 backdrop-blur-md text-gray-800 shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
          <h1 
            className="text-2xl font-black tracking-tight text-emerald-700 flex items-center gap-2 cursor-pointer" 
            onClick={() => { setView('landing'); setSelectedCategory(null); }}
          >
            🌱 GreenTech
          </h1>
          
          <nav className="hidden md:flex space-x-8 font-semibold text-sm text-gray-600">
            <button onClick={() => setView('landing')} className={`hover:text-emerald-600 transition cursor-pointer ${view === 'landing' ? 'text-emerald-700 font-bold' : ''}`}>Home</button>
            <button onClick={() => { setView('shop'); setSelectedCategory(null); }} className={`hover:text-emerald-600 transition cursor-pointer ${view === 'shop' ? 'text-emerald-700 font-bold' : ''}`}>Shop Catalog</button>
            
            {isAdmin && (
              <button 
                onClick={() => setView('admin')} 
                className={`text-rose-600 hover:text-rose-700 transition cursor-pointer font-bold ${view === 'admin' ? 'underline font-black' : ''}`}
              >
                ⚙️ Admin Panel
              </button>
            )}
          </nav>

          <div className="flex items-center gap-4">
            <button onClick={() => setView('cart')} className="relative p-2 text-gray-600 hover:text-emerald-700 transition cursor-pointer mr-2 flex items-center">
              <span className="text-xl">🛒</span>
              {cartBadgeCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[10px] font-black h-4 w-4 rounded-full flex items-center justify-center border border-white">
                  {cartBadgeCount}
                </span>
              )}
            </button>

            {loggedInUser ? (
              <div className="flex items-center gap-3">
                <span 
                  onClick={() => setView('profile')}
                  className="text-xs font-bold text-gray-600 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-xl border border-emerald-100 cursor-pointer transition flex items-center gap-1.5"
                >
                  👤 {loggedInUser.username} {isAdmin && '⭐'}
                </span>
                <button onClick={() => { setLoggedInUser(null); setView('landing'); }} className="text-xs font-bold text-rose-600 hover:underline cursor-pointer">Log Out</button>
              </div>
            ) : (
              <>
                <button onClick={() => setView('login')} className="text-xs font-bold text-gray-600 hover:text-emerald-700 transition cursor-pointer">Log In</button>
                <button onClick={() => setView('signup')} className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer">Sign Up</button>
              </>
            )}
          </div>
        </div>
      </header>

      {view === 'landing' && (
        <LandingPage products={products} categories={CATEGORIES} onCategoryClick={handleCategoryClickFromHome} onShopNow={() => { setView('shop'); setSelectedCategory(null); }} />
      )}
      {view === 'shop' && (
        <ShopPage products={products} categories={CATEGORIES} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} setView={setView} onAddToCart={addToCart} />
      )}
      {(view === 'login' || view === 'signup') && (
        <AuthPage defaultMode={view} setView={setView} setLoggedInUser={setLoggedInUser} />
      )}
      {view === 'cart' && (
        <CartPage cartItems={cartItems} updateQuantity={updateQuantity} removeFromCart={removeFromCart} setView={setView} />
      )}
      {view === 'profile' && (
        <ProfilePage loggedInUser={loggedInUser} setView={setView} />
      )}
      
      {view === 'admin' && (
        isAdmin ? (
          <AdminPanel products={products} categories={CATEGORIES} refreshProducts={fetchInventoryFromBackend} setView={setView} />
        ) : (
          <div className="max-w-md mx-auto my-20 p-8 bg-white rounded-2xl shadow-md border border-gray-100 text-center flex flex-col items-center gap-4">
            <span className="text-5xl">🛑</span>
            <h3 className="text-xl font-black text-gray-900">Access Restricted</h3>
            <p className="text-sm text-gray-500">You must be logged in as an admin to view this page.</p>
            <button onClick={() => setView('landing')} className="bg-emerald-600 text-white font-bold text-xs px-6 py-3 rounded-xl cursor-pointer">Return Home</button>
          </div>
        )
      )}

      <AiChatWidget />

      <footer className="bg-gray-900 text-gray-400 py-12 px-4 border-t border-gray-800 mt-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div>
            <h3 className="text-white font-bold text-lg mb-1">🌱 GreenTech Enterprise</h3>
            <p className="text-xs text-gray-500">Providing automated plant management items and verified premium biology globally.</p>
          </div>
          <div className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} GreenTech Project Core. Localized Currency Framework Active.
          </div>
        </div>
      </footer>

    </div>
  );
}