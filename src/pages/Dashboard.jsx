import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { getRank, LEVELS } from '../data/questions';

function formatTime(seconds) {
  if (seconds < 60) return `${seconds}s`;
  const m = Math.floor(seconds / 60);
  const h = Math.floor(m / 60);
  if (h > 0) return `${h}s ${m % 60}d`;
  return `${m} daqiqa`;
}

function getLevelProgress(stats, level) {
  const lvl = stats?.byLevel?.[level];
  if (!lvl) return 0;
  let correct = 0, total = 0;
  Object.values(lvl).forEach(cat => { correct += cat.correct; total += cat.total; });
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
}

const LEVEL_DESCS = { N5: 'Boshlang\'ich', N4: 'Elementar', N3: 'O\'rta (Asosiy)', N2: 'Yuqori', N1: 'Professional' };

export default function Dashboard() {
  const { currentUser, navigate, getLiveTime } = useApp();
  const [liveTime, setLiveTime] = useState(getLiveTime());

  useEffect(() => {
    const t = setInterval(() => setLiveTime(getLiveTime()), 10000);
    return () => clearInterval(t);
  }, [getLiveTime]);

  const stats = currentUser.stats || {};
  const rank = getRank(stats.totalXP || 0);
  const accuracy = stats.totalAnswered > 0
    ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
    : 0;

  const recentHistory = (stats.quizHistory || []).slice(0, 5);

  const catIcons = { kanji: '漢', grammar: '文', reading: '読' };
  const catNames = { kanji: 'Kanji', grammar: 'Grammatika', reading: 'O\'qish' };

  return (
    <div className="page-container animate-fadeup">
      {/* Hero */}
      <div className="dashboard-hero">
        <div className="hero-greeting">こんにちは！ Salom,</div>
        <div className="hero-name">{currentUser.name}<span>さん</span> 👋</div>
        <div className="hero-badges">
          <span className="badge badge-rank">🏆 {rank.title} ({rank.titleEn})</span>
          <span className="badge badge-xp">⚡ {stats.totalXP || 0} XP</span>
          <span className="badge badge-time">⏱ {formatTime(liveTime)}</span>
          <span className="badge badge-coins">🪙 {stats.coins || 0}</span>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">⚡</span>
          <div className="stat-value">{stats.totalXP || 0}</div>
          <div className="stat-label">Jami XP</div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">📝</span>
          <div className="stat-value">{stats.totalQuizzes || 0}</div>
          <div className="stat-label">Yakunlangan testlar</div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🎯</span>
          <div className="stat-value">{accuracy}%</div>
          <div className="stat-label">To'g'rilik darajasi</div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">⏱</span>
          <div className="stat-value">{formatTime(liveTime)}</div>
          <div className="stat-label">Saytda o'tkazilgan vaqt</div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="dashboard-grid">
        <div>
          {/* Level Progress */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="section-header">
              <span className="section-title">Daraja bo'yicha progress</span>
            </div>
            <div className="level-progress-list">
              {LEVELS.map(lvl => {
                const pct = getLevelProgress(stats, lvl);
                return (
                  <div className="level-progress-item" key={lvl}>
                    <div className="level-progress-header">
                      <span className={`level-tag ${lvl === 'N3' ? 'focus' : ''}`}>
                        {lvl} {lvl === 'N3' && '⭐'}
                      </span>
                      <span className="level-pct">{pct > 0 ? `${pct}% to'g'ri` : LEVEL_DESCS[lvl]}</span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className={`progress-fill ${lvl.toLowerCase()}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent History */}
          {recentHistory.length > 0 && (
            <div className="card">
              <div className="section-header">
                <span className="section-title">So'nggi natijalar</span>
              </div>
              <div className="history-list">
                {recentHistory.map((h, i) => (
                  <div className="history-item" key={i}>
                    <div style={{ fontSize: 22 }}>{catIcons[h.category]}</div>
                    <div className="history-level-cat">
                      <span className="history-level">{h.level}</span>
                      <span className="history-cat">{catNames[h.category]}</span>
                    </div>
                    <div className="history-score">
                      <div className="history-correct">{h.correct}/{h.total} ✓</div>
                      <div className="history-xp">+{h.xpGained} XP</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div>
          {/* Quick Actions */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="section-header">
              <span className="section-title">Tezkor boshlash</span>
            </div>
            <div className="quick-actions">
              <button className="quick-btn primary" onClick={() => navigate('quizSetup', { level: 'N3', category: 'kanji' })}>
                <span className="quick-btn-icon">🎯</span>
                <span className="quick-btn-text">
                  N3 Testi boshlash
                  <small>Asosiy daraja</small>
                </span>
                <span>→</span>
              </button>
              <button className="quick-btn" onClick={() => navigate('quizSetup', { level: 'N3', category: 'grammar' })}>
                <span className="quick-btn-icon">文</span>
                <span className="quick-btn-text">
                  N3 Grammatika
                  <small>10 ta savol</small>
                </span>
                <span>→</span>
              </button>
              <button className="quick-btn" onClick={() => navigate('quizSetup', { level: 'N3', category: 'reading' })}>
                <span className="quick-btn-icon">📖</span>
                <span className="quick-btn-text">
                  N3 O'qish
                  <small>Matnli savollar</small>
                </span>
                <span>→</span>
              </button>
              <button className="quick-btn" onClick={() => navigate('quizSetup')}>
                <span className="quick-btn-icon">📚</span>
                <span className="quick-btn-text">
                  Barcha darajalar
                  <small>N5 dan N1 gacha</small>
                </span>
                <span>→</span>
              </button>
              <button className="quick-btn" onClick={() => navigate('leaderboard')}>
                <span className="quick-btn-icon">🏆</span>
                <span className="quick-btn-text">
                  Reyting jadvali
                  <small>Boshqa o'quvchilar</small>
                </span>
                <span>→</span>
              </button>
              <button className="quick-btn mock-quick-btn" onClick={() => navigate('mockTest')}>
                <span className="quick-btn-icon">🎓</span>
                <span className="quick-btn-text">
                  Mock Imtihon
                  <small>🪙 50 tanga · 25 savol · 60 daqiqa</small>
                </span>
                <span>→</span>
              </button>
            </div>
          </div>

          {/* Rank Info */}
          <div className="card" style={{ borderColor: 'rgba(245,158,11,0.2)' }}>
            <div className="section-header">
              <span className="section-title">Unvon darajasi</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { min: 0, title: '初心者', en: 'Beginner' },
                { min: 100, title: '学習者', en: 'Learner' },
                { min: 300, title: '努力家', en: 'Hard Worker' },
                { min: 600, title: '上級者', en: 'Advanced' },
                { min: 1000, title: '達人', en: 'Expert' },
                { min: 2000, title: '忍者', en: 'Ninja' },
              ].map(r => {
                const active = stats.totalXP >= r.min;
                const isCurrent = getRank(stats.totalXP || 0).min === r.min;
                return (
                  <div key={r.min} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '8px 12px', borderRadius: 8,
                    background: isCurrent ? 'rgba(245,158,11,0.1)' : 'transparent',
                    border: isCurrent ? '1px solid rgba(245,158,11,0.3)' : '1px solid transparent',
                    opacity: active ? 1 : 0.35
                  }}>
                    <span style={{ fontSize: 16, width: 24, textAlign: 'center' }}>
                      {active ? '✓' : '○'}
                    </span>
                    <span style={{ fontSize: 15, fontWeight: 700, color: isCurrent ? 'var(--gold)' : 'var(--text2)' }}>
                      {r.title}
                    </span>
                    <span style={{ fontSize: 12, color: 'var(--text3)' }}>{r.en}</span>
                    <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text3)' }}>
                      {r.min} XP
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
