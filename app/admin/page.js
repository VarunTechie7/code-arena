'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    // For simplicity, we'll check against a password from env/hardcoded
    // In a real app, use NextAuth or similar.
    if (password === 'codearena2026RIT') {
      localStorage.setItem('adminAuth', 'true');
      router.push('/admin/dashboard');
    } else {
      setError('Invalid password');
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center py-12">
      <div className="w-full max-w-sm glass-card p-8">
        <h1 className="text-2xl font-bold mb-6 text-center">Host Login</h1>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1">Passkey</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-surface-200 focus:ring-2 focus:ring-brand-500 outline-none transition-all"
              placeholder="Enter host passkey"
              required
            />
          </div>
          
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          
          <button type="submit" className="btn-primary w-full py-3">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
