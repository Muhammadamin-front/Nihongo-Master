import React, { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { getRank } from '../data/questions';

export default function Leaderboard() {
  const { currentUser, getAllUsers } = useApp();

  const ranked = useMemo(() => {
    const all = getAllUsers();
    return all
      .map(u => ({ ...u, stats: u.stats || { totalXP: 0, totalQuizzes: 0 } }))
      .sort((a, b) => (b.stats.totalXP || 0) - (a.stats.totalXP || 0));
  }, [getAllUsers]);

  const myRank = ranked.findIndex(u => u.id === currentUser?.id) + 1;

  const getRankDisplay = (i) => {
    if (i === 0) return <span className="lb-rank gold">🥇</span>;
    if (i === 1) return <span className="lb-rank silver">🥈</span>;
    if (i === 2) return <span className="lb-rank bronze">🥉</span>;
    return <span className="lb-rank">#{i + 1}</span>;
  };

  return (
    <div className="leaderboard-page animate-fadeup">
      <div className="leaderboard-header-card">
        <div className="leaderboard-icon">🏆</div>
        <h2 className="leaderboard-title">Global Reyting</h2>
        <p className="leaderboard-subtitle">
          {ranked.length} ta o'quvchi · Sizning o'rningiz: #{myRank || '—'}
        </p>
      </div>

      {ranked.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <p className="empty-state-text">Hali hech kim ro'yxatdan o'tmagan</p>
        </div>
      ) : (
        <div className="leaderboard-table">
          <div className="lb-row lb-head">
            <div style={{ textAlign: 'center' }}>#</div>
            <div>O'quvchi</div>
            <div style={{ textAlign: 'right' }}>XP</div>
            <div style={{ textAlign: 'right' }}>Testlar</div>
          </div>
          {ranked.map((user, i) => {
            const rank = getRank(user.stats.totalXP || 0);
            const isMe = user.id === currentUser?.id;
            const acc = user.stats.totalAnswered > 0
              ? Math.round((user.stats.totalCorrect / user.stats.totalAnswered) * 100)
              : 0;
            return (
              <div key={user.id} className={`lb-row ${isMe ? 'is-me' : ''}`}>
                {getRankDisplay(i)}

                <div className="lb-user">
                  <div className="lb-avatar">{user.name.charAt(0).toUpperCase()}</div>
                  <div>
                    <div className="lb-name">
                      {user.name}{isMe && <span style={{ color: 'var(--red2)', marginLeft: 6, fontSize: 11 }}>← Siz</span>}
                    </div>
                    <div className="lb-rank-title">
                      {rank.title} · {acc}% to'g'ri
                    </div>
                  </div>
                </div>

                <div className="lb-xp">⚡ {user.stats.totalXP || 0}</div>
                <div className="lb-quizzes">{user.stats.totalQuizzes || 0} test</div>
              </div>
            );
          })}
        </div>
      )}

      {myRank > 3 && (
        <div style={{ marginTop: 16, padding: '14px 20px', background: 'rgba(220,38,38,0.08)', border: '1px solid rgba(220,38,38,0.2)', borderRadius: 12, fontSize: 14, color: 'var(--text2)' }}>
          💪 Siz #{myRank}-o'rindasiz. Ko'proq test yechib yuqoriga chiqing!
        </div>
      )}
    </div>
  );
}
