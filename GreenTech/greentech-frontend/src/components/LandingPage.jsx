import React from 'react';

export default function LandingPage({ products, categories, onCategoryClick, onShopNow }) {
  const featuredProducts = products.slice(-3).reverse();

  return (
    <div className="bg-slate-50/50 min-h-screen font-sans antialiased animate-fadeIn">
      
      <section className="relative min-h-[85vh] flex items-center bg-radial from-slate-900 via-emerald-950 to-zinc-950 text-white px-6 py-20 overflow-hidden border-b border-emerald-900/40">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-500/15 rounded-full blur-[120px]"></div>

        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 text-xs font-black tracking-widest uppercase px-4 py-2 rounded-xl border border-emerald-500/20 shadow-xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Next-Gen Automated Botany
            </div>
            
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.05] bg-gradient-to-r from-white via-slate-100 to-emerald-200 bg-clip-text text-transparent">
              Elevate Your Space <br />With Smart Hardware
            </h2>
            
            <p className="text-sm md:text-base text-slate-300/90 max-w-xl font-medium leading-relaxed">
              Seamlessly merge automated plant care technology with premium organic biology. Explore luxury indoor bonsai setups, verified high-yield seeds, and dynamic environmental monitoring gadgets.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 mt-4 w-full sm:w-auto">
              <button 
                onClick={onShopNow}
                className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs uppercase tracking-wider px-8 py-4 rounded-xl shadow-xl shadow-emerald-950/50 hover:shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5 cursor-pointer active:translate-y-0"
              >
                Explore Catalog ৳
              </button>
              <button 
                onClick={() => onCategoryClick(4)}
                className="w-full sm:w-auto bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs px-6 py-4 rounded-xl transition cursor-pointer"
              >
                View Smart Gadgets
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 mt-4 border-t border-slate-800/60 w-full max-w-md">
              <div>
                <p className="text-xl md:text-2xl font-black text-white">100%</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Verified Biology</p>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-black text-white">24/7</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">AI Care Monitoring</p>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-black text-white">Fast</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Nationwide Shipping</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 hidden lg:block relative">
            <div className="bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 p-8 rounded-3xl border border-white/10 backdrop-blur-3xl shadow-2xl relative group">
              <div className="absolute inset-0 bg-slate-950/40 rounded-3xl -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80" 
                alt="Smart Plant Core" 
                className="rounded-2xl object-cover h-80 w-full shadow-inner border border-white/5 grayscale-[20%] group-hover:grayscale-0 transition duration-700" 
              />
              <div className="absolute -bottom-6 -left-6 bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl flex items-center gap-3">
                <span className="text-2xl bg-emerald-500/10 p-2 rounded-xl text-emerald-400">⚡</span>
                <div>
                  <p className="text-xs font-black text-white">Automated Matrix</p>
                  <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Active & Online</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 my-24">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-black tracking-widest text-emerald-600 uppercase bg-emerald-50 px-3 py-1 rounded-md border border-emerald-100">Classifications</span>
          <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mt-3">Architectural Store Subsections</h3>
          <p className="text-xs text-slate-400 font-semibold max-w-md mt-2">Filter inventory entries down instantly to specific technical deployment categories.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {categories.filter(c => c.id !== null).map(cat => (
            <button
              key={cat.id}
              onClick={() => onCategoryClick(cat.id)}
              className="bg-white hover:bg-emerald-600/90 border border-slate-200/60 p-6 rounded-2xl flex flex-col items-center text-center gap-4 transition-all duration-300 shadow-xs hover:shadow-xl hover:-translate-y-1 group cursor-pointer relative overflow-hidden"
            >
              {/* Card Subtle Accents */}
              <div className="absolute -right-6 -bottom-6 w-12 h-12 bg-slate-50 group-hover:bg-emerald-500/20 rounded-full transition duration-300"></div>
              
              <span className="text-3xl bg-slate-50 group-hover:bg-white/10 p-3 rounded-2xl transform group-hover:scale-110 group-hover:rotate-3 transition duration-300 shadow-xs">
                {cat.id === 1 && '🌱'}
                {cat.id === 2 && '🌳'}
                {cat.id === 3 && '🌾'}
                {cat.id === 4 && '⚙️'}
                {cat.id === 5 && '🥦'}
                {cat.id === 6 && '🌸'}
              </span>
              
              <span className="text-xs font-black text-slate-800 group-hover:text-white transition duration-200 mt-1">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-b from-slate-100/70 to-slate-50/20 py-24 border-t border-slate-200/60">
        <div className="max-w-6xl mx-auto px-6">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-14">
            <div>
              <span className="text-xs font-black tracking-widest text-teal-600 uppercase bg-teal-50 px-3 py-1 rounded-md border border-teal-100">Live Inventory</span>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mt-3">Fresh Arrivals & Restocks</h3>
              <p className="text-xs text-slate-400 font-semibold mt-1">The absolute latest additions directly sourced from global bio-hardware channels.</p>
            </div>
            <button 
              onClick={onShopNow} 
              className="text-xs font-black text-emerald-700 hover:text-emerald-800 bg-white hover:bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-xl shadow-xs transition duration-200 cursor-pointer shrink-0"
            >
              View Full Catalog Container →
            </button>
          </div>

          {featuredProducts.length === 0 ? (
            <div className="text-center py-16 text-slate-400 font-bold bg-white rounded-3xl border border-dashed border-slate-300 max-w-lg mx-auto flex flex-col items-center gap-3 shadow-xs">
              <span className="text-3xl">📦</span>
              <p className="text-sm">Database currently initialized with 0 active rows.</p>
              <p className="text-xs text-slate-400 font-normal">Log into your Admin account to push live storefront objects.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map(prod => (
                <div 
                  key={prod.id} 
                  className="bg-white rounded-3xl border border-slate-100 overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-300 group relative"
                >
                  <span className="absolute top-4 left-4 z-10 bg-slate-900/80 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md border border-white/10">
                    New Add
                  </span>
                  
                  <div className="relative overflow-hidden aspect-video bg-slate-100">
                    <img 
                      src={prod.imageUrl} 
                      alt={prod.name} 
                      className="h-full w-full object-cover transform group-hover:scale-105 transition duration-700 ease-out" 
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow">
                    <h4 className="font-black text-slate-900 text-lg mb-1.5 group-hover:text-emerald-700 transition duration-200 line-clamp-1">
                      {prod.name}
                    </h4>
                    <p className="text-xs text-slate-500/90 mb-5 line-clamp-2 leading-relaxed font-medium">
                      {prod.description}
                    </p>
                    
                    <div className="flex justify-between items-center mt-auto border-t border-slate-100 pt-4">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Store Price</span>
                        <span className="text-xl font-black text-slate-900 tracking-tight">
                          ৳ {prod.price.toLocaleString('en-BD')}
                        </span>
                      </div>
                      <button 
                        onClick={onShopNow} 
                        className="bg-slate-900 hover:bg-emerald-600 text-white group-hover:shadow-lg group-hover:shadow-emerald-600/10 text-xs font-black px-5 py-2.5 rounded-xl transition-all duration-300 cursor-pointer"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}