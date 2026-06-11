import React from 'react';

export default function CartPage({ cartItems, updateQuantity, removeFromCart, setView }) {
  
  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="max-w-4xl mx-auto px-4 my-10 animate-fadeIn">
      <div className="mb-8 flex items-center gap-2 text-sm font-semibold text-gray-500">
        <button onClick={() => setView('landing')} className="hover:text-emerald-700 cursor-pointer">Home</button>
        <span>/</span>
        <span className="text-gray-900">Your Shopping Cart</span>
      </div>

      <h2 className="text-2xl font-black text-gray-900 mb-6 tracking-tight">Shopping Cart Overview</h2>

      {cartItems.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm max-w-lg mx-auto flex flex-col items-center gap-3">
          <span className="text-4xl">🛒</span>
          <h3 className="text-base font-bold text-gray-800">Your cart is empty</h3>
          <p className="text-xs text-gray-400 leading-relaxed">Explore our automated catalog to add verified premium items.</p>
          <button onClick={() => setView('shop')} className="mt-2 bg-emerald-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer shadow-xs">
            Browse Store Stock
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 flex flex-col gap-4">
            {cartItems.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs flex items-center gap-4">
                <img src={item.imageUrl} alt={item.name} className="h-16 w-16 object-cover rounded-xl border border-gray-50" />
                
                <div className="flex-grow min-w-0">
                  <h4 className="font-bold text-sm text-gray-900 truncate">{item.name}</h4>
                  <span className="text-xs text-emerald-700 font-bold block mt-0.5">৳ {item.price.toLocaleString('en-BD')}</span>
                </div>

                <div className="flex items-center border border-gray-200 rounded-xl bg-gray-50 overflow-hidden">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 text-xs font-bold hover:bg-gray-100 transition">-</button>
                  <span className="px-2 text-xs font-black text-gray-800 min-w-[20px] text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 text-xs font-bold hover:bg-gray-100 transition">+</button>
                </div>

                <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-rose-600 text-sm transition font-bold px-2 cursor-pointer">
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-fit flex flex-col gap-4">
            <h3 className="font-black text-gray-900 text-base border-b border-gray-50 pb-3">Order Invoice Summary</h3>
            
            <div className="flex justify-between text-xs font-semibold text-gray-500">
              <span>Items Total Count</span>
              <span>{cartItems.reduce((acc, curr) => acc + curr.quantity, 0)} units</span>
            </div>
            
            <div className="flex justify-between text-xs font-semibold text-gray-500">
              <span>Logistics Delivery</span>
              <span className="text-emerald-700 font-bold">FREE Shipping</span>
            </div>

            <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
              <span className="text-sm font-black text-gray-900">Total Payable</span>
              <span className="text-xl font-black text-emerald-800">৳ {totalAmount.toLocaleString('en-BD')}</span>
            </div>

            <button onClick={() => alert("Order routing pipeline success!")} className="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider py-3 rounded-xl transition mt-2 shadow-md cursor-pointer">
              Proceed to Checkout
            </button>
          </div>

        </div>
      )}
    </div>
  );
}