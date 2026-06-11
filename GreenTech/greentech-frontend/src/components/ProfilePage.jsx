import React from 'react';

export default function ProfilePage({ loggedInUser, setView }) {

  const simulatedOrders = [
    { id: "GT-9831", date: "May 12, 2026", total: 87.50, status: "Delivered", item: "Japanese Juniper Bonsai + Seeds" },
    { id: "GT-9420", date: "April 28, 2026", total: 24.99, status: "In Transit", item: "Smart Soil Moisture Meter" }
  ];

  if (!loggedInUser) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-white rounded-2xl shadow-md border border-gray-100 text-center flex flex-col items-center gap-4">
        <span className="text-5xl">🔒</span>
        <h3 className="text-xl font-black text-gray-900">Access Denied</h3>
        <p className="text-sm text-gray-500">You must be signed into an active GreenTech account to view account dashboard data.</p>
        <button 
          onClick={() => setView('login')}
          className="mt-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-6 py-3 rounded-xl transition cursor-pointer shadow-md"
        >
          Go to Login Screen
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 my-10 animate-fadeIn">
      <div className="mb-8 flex items-center gap-2 text-sm font-semibold text-gray-500">
        <button onClick={() => setView('landing')} className="hover:text-emerald-700 cursor-pointer">Home</button>
        <span>/</span>
        <span className="text-gray-900">Account Profile</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs h-fit flex flex-col items-center text-center">
          <div className="h-20 w-20 bg-emerald-100 text-emerald-800 text-2xl font-black rounded-full flex items-center justify-center mb-4 uppercase">
            {loggedInUser.username.substring(0, 2)}
          </div>
          <h3 className="font-black text-gray-900 text-lg">{loggedInUser.username}</h3>
          <p className="text-xs text-gray-400 font-semibold mt-0.5">{loggedInUser.email}</p>
          
          <div className="w-full border-t border-gray-100 my-4 pt-4 text-left flex flex-col gap-3">
            <div>
              <span className="block text-[10px] font-black uppercase text-gray-400 tracking-wider">Account Status</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100 w-fit block mt-0.5">Verified Active</span>
            </div>
            <div>
              <span className="block text-[10px] font-black uppercase text-gray-400 tracking-wider">Database ID Node</span>
              <span className="text-xs font-mono font-bold text-gray-600">ID-000{loggedInUser.id}</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col gap-6">
          <div className="bg-gradient-to-r from-emerald-800 to-teal-800 p-6 rounded-2xl text-white shadow-sm">
            <h3 className="text-xl font-extrabold">Welcome Back, {loggedInUser.username}!</h3>
            <p className="text-xs text-emerald-100/80 mt-1 leading-relaxed">
              From your custom profile dashboard dashboard panel, you can view transaction archives, track pending IoT device deliveries, and organize nursery items.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
            <h4 className="font-black text-gray-900 text-base mb-4 tracking-tight">Recent Order History</h4>
            
            <div className="flex flex-col gap-3">
              {simulatedOrders.map(order => (
                <div key={order.id} className="border border-gray-100 rounded-xl p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3 hover:bg-gray-50/50 transition">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-black text-gray-900">{order.id}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        order.status === 'Delivered' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-gray-400 block mt-1">{order.item}</span>
                  </div>
                  
                  <div className="sm:text-right flex sm:flex-col justify-between items-center border-t sm:border-transparent pt-2 sm:pt-0">
                    <span className="text-xs text-gray-400 font-semibold">{order.date}</span>
                    <span className="text-sm font-black text-emerald-800 sm:mt-0.5">${order.total.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}