'use client';

import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('admin@siajpro.local');
  const [password, setPassword] = useState('Siaj2026Secure!');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) return setError('Credenciales inválidas');
    const data = await res.json();
    localStorage.setItem('token', data.accessToken);
    window.location.href = '/dashboard';
  }

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-slate-100 to-blue-50">
      <form onSubmit={onSubmit} className="w-full max-w-md card space-y-4">
        <h1 className="text-2xl font-semibold">Acceso profesional SIAJ PRO</h1>
        <p className="text-sm text-slate-600">Herramienta de apoyo ético a la intervención socioeducativa.</p>
        <input className="w-full rounded border p-2" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" />
        <input className="w-full rounded border p-2" value={password} onChange={(e)=>setPassword(e.target.value)} type="password" placeholder="Contraseña" />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button className="w-full rounded bg-brand-700 text-white py-2">Iniciar sesión</button>
      </form>
    </div>
  );
}
