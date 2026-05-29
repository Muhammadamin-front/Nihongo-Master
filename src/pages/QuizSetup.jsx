import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { LEVELS } from '../data/questions';

const LEVEL_INFO = {
  N5: { desc: 'Boshlang\'ich', color: '#22c55e' },
  N4: { desc: 'Elementar', color: '#3b82f6' },
  N3: { desc: 'O\'rta (Asosiy)', color: '#ef4444' },
  N2: { desc: 'Yuqori', color: '#a855f7' },
  N1: { desc: 'Professional', color: '#f59e0b' },
};

const CATEGORIES = [
  { id: 'kanji', icon: '漢', name: 'Kanji', jp: '漢字' },
  { id: 'grammar', icon: '文', name: 'Grammatika', jp: '文法' },
  { id: 'reading', icon: '読', name: 'O\'qish', jp: '読解' },
];

export default function QuizSetup() {
  const { navigate, pageParams } = useApp();
  const [level, setLevel] = useState(pageParams?.level || 'N3');
  const [category, setCategory] = useState(pageParams?.category || 'kanji');

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Test sozlamalari</h1>
        <p className="page-subtitle">Daraja va kategoriyani tanlang</p>
      </div>

      <div className="quiz-setup animate-fadeup">
        {/* Level */}
        <div className="section-header">
          <span className="section-title">📊 JLPT Darajasi</span>
        </div>
        <div className="level-grid">
          {LEVELS.map(lvl => (
            <div
              key={lvl}
              className={`level-card ${level === lvl ? 'selected' : ''} ${lvl === 'N3' ? 'focus-level' : ''}`}
              onClick={() => setLevel(lvl)}
            >
              <div className="level-badge" style={{ color: LEVEL_INFO[lvl].color }}>{lvl}</div>
              <div className="level-desc">{LEVEL_INFO[lvl].desc}</div>
              {lvl === 'N3' && <div className="focus-label">⭐ Asosiy</div>}
            </div>
          ))}
        </div>

        {/* Category */}
        <div className="section-header" style={{ marginTop: 8 }}>
          <span className="section-title">📂 Kategoriya</span>
        </div>
        <div className="category-grid">
          {CATEGORIES.map(cat => (
            <div
              key={cat.id}
              className={`category-card ${category === cat.id ? 'selected' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              <div className="category-icon">{cat.icon}</div>
              <div className="category-name">{cat.name}</div>
              <div className="category-jp">{cat.jp}</div>
            </div>
          ))}
        </div>

        {/* Info Box */}
        <div style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 12, padding: '16px 20px', marginBottom: 20,
          display: 'flex', gap: 12, alignItems: 'center'
        }}>
          <span style={{ fontSize: 20 }}>ℹ️</span>
          <div style={{ fontSize: 13, color: 'var(--text3)', lineHeight: 1.6 }}>
            <strong style={{ color: 'var(--text2)' }}>{level} – {CATEGORIES.find(c => c.id === category)?.jp} testi:</strong><br />
            10 ta savol · Har bir savol uchun javoblar avval yashirilgan bo'ladi
          </div>
        </div>

        <button
          className="btn-start-quiz"
          onClick={() => navigate('quiz', { level, category })}
        >
          テストを始める → Test boshlash
        </button>
      </div>
    </div>
  );
}
