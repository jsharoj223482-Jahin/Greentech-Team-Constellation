import React, { useState } from 'react';
import axios from 'axios';

export default function AdminPanel({ products, categories, refreshProducts, setView }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [categoryId, setCategoryId] = useState('1'); 
  const [message, setMessage] = useState('');

  const handleAddItem = (e) => {
  e.preventDefault();
  setMessage('');

  const newProduct = {
    name: name,
    description: description,
    price: parseFloat(price),
    imageUrl: imageUrl,
    categoryId: parseInt(categoryId)
  };

  axios.post('http://localhost:8080/api/products', newProduct)
    .then(() => {
      setMessage('🎉 Product pushed into database inventory successfully!');
      refreshProducts();
      clearForm();
    })
    .catch(err => console.error("Database CRUD push failed:", err));
};

  const handleDeleteItem = (id) => {
    if (window.confirm("Are you certain you want to purge this row entry?")) {
      axios.delete(`http://localhost:8080/api/products/${id}`)
        .then(() => refreshProducts())
        .catch(err => console.error("Database item drop failure:", err));
    }
  };

  const clearForm = () => {
    setName(''); setDescription(''); setPrice(''); setImageUrl('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 my-10 animate-fadeIn">
      <div className="mb-8 flex justify-between items-center border-b border-gray-100 pb-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
          <button onClick={() => setView('landing')} className="hover:text-emerald-700 cursor-pointer">Home</button>
          <span>/</span>
          <span className="text-gray-900">Database Administration Pipeline</span>
        </div>
        <span className="bg-rose-50 text-rose-700 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-rose-100">
          System Core Root
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs h-fit">
          <h3 className="text-lg font-black text-gray-900 mb-4 tracking-tight">Add New Stock Row</h3>
          
          {message && <div className="p-3 mb-4 text-xs font-bold bg-emerald-50 text-emerald-700 rounded-xl">{message}</div>}

          <form onSubmit={handleAddItem} className="flex flex-col gap-4">
            <div>
              <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Product Name</label>
              <input type="text" required value={name} onChange={e => setName(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-emerald-600" placeholder="e.g., Arabian Jasmine Sapling" />
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Catalog Section Group</label>
              <select value={categoryId} onChange={e => setCategoryId(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-emerald-600">
                {categories.filter(c => c.id !== null).map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Base Price (৳ BDT)</label>
              <input type="number" step="0.01" required value={price} onChange={e => setPrice(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-emerald-600" placeholder="e.g., 450" />
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Imagery Assets Link</label>
              <input type="text" required value={imageUrl} onChange={e => setImageUrl(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-emerald-600" placeholder="https://..." />
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase text-gray-400 mb-1">Item Overview Description</label>
              <textarea rows="3" required value={description} onChange={e => setDescription(e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-emerald-600" placeholder="Specify watering parameters..."></textarea>
            </div>

            <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-md transition mt-2 cursor-pointer text-xs uppercase tracking-wider">
              Push Entry Row
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
          <h3 className="text-lg font-black text-gray-900 mb-4 tracking-tight">Live Database Inventory Rows ({products.length} Items)</h3>
          
          <div className="flex flex-col gap-3 max-h-[550px] overflow-y-auto pr-2">
            {products.map(prod => (
              <div key={prod.id} className="border border-gray-100 rounded-xl p-3 flex items-center justify-between gap-4 bg-gray-50/30 hover:bg-gray-50 transition">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={prod.imageUrl} alt={prod.name} className="h-12 w-12 object-cover rounded-lg shrink-0 border border-gray-100" />
                  <div className="min-w-0">
                    <h4 className="font-bold text-gray-900 text-sm truncate">{prod.name}</h4>
                    <span className="text-[11px] font-bold text-emerald-700">৳ {prod.price.toLocaleString('en-BD')}</span>
                  </div>
                </div>
                
                <button onClick={() => handleDeleteItem(prod.id)} className="bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold px-3 py-1.5 rounded-xl transition cursor-pointer shrink-0">
                  Delete Item
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}