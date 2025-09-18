import React, { useState } from 'react';
import api from '../api'; // Import your axios API utility

const Signup = ({ onSignup, switchToLogin, onBack }) => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/signup', form);
      alert(res.data.msg); // "User created"
      onSignup(form); // You can also auto-login or switch to login
    } catch (err) {
      setError(err.response?.data?.detail || 'Signup failed');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-sm relative">
        <button onClick={onBack} className="absolute left-4 top-4 text-primary-600 underline">Back</button>
        <h2 className="text-xl font-bold mb-4 text-center">Sign Up</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full px-3 py-2 border rounded-lg" required />
          <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Password" className="w-full px-3 py-2 border rounded-lg" required />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button type="submit" className="w-full py-2 bg-primary-600 text-white rounded-lg">Sign Up</button>
        </form>
        <p className="mt-4 text-sm text-center">Already have an account? <button className="text-primary-600 underline" onClick={switchToLogin}>Login</button></p>
      </div>
    </div>
  );
};

export default Signup;
