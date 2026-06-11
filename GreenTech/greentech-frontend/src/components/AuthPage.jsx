import React, { useState } from 'react';
import axios from 'axios';

export default function AuthPage({ defaultMode, setView, setLoggedInUser }) {
  const [isLogin, setIsLogin] = useState(defaultMode === 'login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (isLogin) {
      axios.post('http://localhost:8080/api/users/login', { username, password })
        .then(res => {
          setLoggedInUser(res.data);
          setView('landing');
        })
        .catch(err => setError(err.response?.data || 'Login failed!'));
    } else {
      axios.post('http://localhost:8080/api/users/register', { username, email, password })
        .then(res => {
          setMessage(res.data + ' Please log in now.');
          setIsLogin(true);
          clearForm();
        })
        .catch(err => setError(err.response?.data || 'Registration failed!'));
    }
  };

  const clearForm = () => {
    setUsername('');
    setEmail('');
    setPassword('');
  };

  return (
    <div className="max-w-md mx-auto my-16 p-8 bg-white rounded-2xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-black text-center text-gray-900 mb-6">
        {isLogin ? 'Welcome Back to GreenTech' : 'Create Your Account'}
      </h2>

      {message && <div className="p-3 mb-4 text-xs font-bold bg-emerald-50 text-emerald-700 rounded-xl">{message}</div>}
      {error && <div className="p-3 mb-4 text-xs font-bold bg-rose-50 text-rose-600 rounded-xl">{error}</div>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Username</label>
          <input 
            type="text" required value={username} onChange={e => setUsername(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-emerald-600"
          />
        </div>

        {!isLogin && (
          <div>
            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Email Address</label>
            <input 
              type="email" required value={email} onChange={e => setEmail(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-emerald-600"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Password</label>
          <input 
            type="password" required value={password} onChange={e => setPassword(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-emerald-600"
          />
        </div>

        <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-md transition mt-2 cursor-pointer">
          {isLogin ? 'Log In' : 'Sign Up'}
        </button>
      </form>

      <div className="text-center mt-6 text-sm">
        <span className="text-gray-500">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
        </span>
        <button 
          onClick={() => { setIsLogin(!isLogin); setError(''); setMessage(''); }}
          className="text-emerald-700 font-bold hover:underline cursor-pointer"
        >
          {isLogin ? 'Register Here' : 'Log In Instead'}
        </button>
      </div>
    </div>
  );
}