import React, { useState } from 'react';

export default function ShopPage({ products, categories, selectedCategory, setSelectedCategory, setView, onAddToCart }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(prod => 
    prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    prod.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="max-w-6xl mx-auto px-4 my-10 animate-fadeIn">
      <div className="mb-8 flex items-center gap-2 text-sm font-semibold text-gray-500">
        <button onClick={() => setView('landing')} className="hover:text-emerald-700 cursor-pointer">Home</button>
        <span>/</span>
        <span className="text-gray-900">Shop Catalog</span>
      </div>

      <div className="mb-8 max-w-xl">
        <label className="block text-xs font-black uppercase text-gray-400 mb-2 tracking-wider">Search Catalog</label>
        <div className="relative flex items-center">
          <span className="absolute left-4 text-gray-400 text-base pointer-events-none">🔍</span>
          <input 
            type="text"
            placeholder="Search for bonsai, seeds, smart gadgets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-2xl pl-11 pr-10 py-3 text-sm shadow-xs focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-4 text-gray-400 hover:text-gray-600 text-xs font-bold cursor-pointer">✕</button>
          )}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-1/4 bg-white p-5 rounded-2xl shadow-xs border border-gray-200/60 h-fit md:sticky md:top-24">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Shop Categories</h3>
          <div className="flex flex-row md:flex-col gap-1.5 overflow-x-auto pb-2 md:pb-0">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => { setSelectedCategory(cat.id); setSearchQuery(''); }}
                className={`text-left px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat.id ? 'bg-emerald-600 text-white shadow-md' : 'bg-gray-50 text-gray-600 hover:bg-emerald-50 hover:text-emerald-700'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </aside>

        <main className="w-full md:w-3/4">
          <div className="bg-white p-4 rounded-xl mb-6 shadow-xs border border-gray-100 flex justify-between items-center">
            <span className="text-sm font-bold text-gray-700">
              Showing: <span className="text-emerald-700">{categories.find(c => c.id === selectedCategory)?.name}</span>
            </span>
            <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-md">
              {filteredProducts.length} Products Found
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200 text-gray-400 font-medium">
              ❌ No products match your search details.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(prod => (
                <div key={prod.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300">
                  <img src={prod.imageUrl} alt={prod.name} className="h-44 w-full object-cover" />
                  <div className="p-4 flex flex-col flex-grow">
                    <h4 className="font-bold text-gray-900 text-base mb-1 line-clamp-1">{prod.name}</h4>
                    <p className="text-xs text-gray-500 mb-4 line-clamp-2 leading-relaxed">{prod.description}</p>
                    <div className="flex justify-between items-center mt-auto border-t border-gray-50 pt-3">
                      <span className="text-lg font-black text-emerald-800">৳ {prod.price.toLocaleString('en-BD')}</span>
                      <button onClick={() => onAddToCart(prod)} className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </section>
  );
}