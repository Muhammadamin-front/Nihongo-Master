import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function AuthPage() {
  const { login, register } = useApp();
  const [tab, setTab] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (tab === 'register') {
      if (!form.name.trim()) { setError('Ismingizni kiriting'); setLoading(false); return; }
      if (!form.email.trim()) { setError('Email kiriting'); setLoading(false); return; }
      if (form.password.length < 4) { setError('Parol kamida 4 ta belgidan iborat bo\'lsin'); setLoading(false); return; }
      const res = register(form.name, form.email, form.password);
      if (!res.ok) setError(res.error);
    } else {
      if (!form.email.trim() || !form.password) { setError('Email va parolni kiriting'); setLoading(false); return; }
      const res = login(form.email, form.password);
      if (!res.ok) setError(res.error);
    }

    setLoading(false);
  };

  const chars = ['日', '本', '語', '学', '習', 'N3', '漢', '字'];

  return (
    <div className="auth-page">
      <div className="auth-bg">
        {chars.map((c, i) => (
          <div
            key={i}
            className="auth-bg-char"
            style={{
              left: `${10 + i * 12}%`,
              top: `${10 + (i % 3) * 30}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${6 + i}s`,
            }}
          >
            {c}
          </div>
        ))}
      </div>

      <div className="auth-card animate-fadeup">
        <div className="auth-header">
          <div className="auth-logo">日</div>
          <h1 className="auth-title">Nihongo<span>Master</span></h1>
          <p className="auth-subtitle">JLPT N5〜N1 Tayyorlov Platformasi</p>
        </div>

        <div className="auth-tabs">
          <button className={`auth-tab ${tab === 'login' ? 'active' : ''}`} onClick={() => { setTab('login'); setError(''); }}>
            Kirish
          </button>
          <button className={`auth-tab ${tab === 'register' ? 'active' : ''}`} onClick={() => { setTab('register'); setError(''); }}>
            Ro'yxatdan o'tish
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {tab === 'register' && (
            <div className="form-group">
              <label className="form-label">Ismingiz</label>
              <input
                className="form-input"
                type="text"
                placeholder="Masalan: Akbar"
                value={form.name}
                onChange={set('name')}
                autoComplete="name"
              />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              className="form-input"
              type="email"
              placeholder="email@example.com"
              value={form.email}
              onChange={set('email')}
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Parol</label>
            <input
              className="form-input"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={set('password')}
              autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
            />
          </div>

          {error && <div className="form-error">⚠ {error}</div>}

          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? '...' : tab === 'login' ? 'Kirish →' : 'Ro\'yxatdan o\'tish →'}
          </button>
        </form>
      </div>
    </div>
  );
}
