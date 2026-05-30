import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getRank } from '../data/questions';

export default function Navbar() {
  const { currentUser, navigate, currentPage, logout, isAdminMode, adminLogin, theme, toggleTheme } = useApp();
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [pwd, setPwd] = useState('');
  const [pwdError, setPwdError] = useState(false);

  if (!currentUser) return null;
  const rank = getRank(currentUser.stats?.totalXP || 0);

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    if (adminLogin(pwd)) {
      setShowAdminModal(false);
      setPwd('');
      navigate('admin');
    } else {
      setPwdError(true);
      setTimeout(() => setPwdError(false), 1500);
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand" onClick={() => navigate('dashboard')}>
          <div className="navbar-logo">日</div>
          <span className="navbar-title">Nihongo<span>Master</span></span>
        </div>

        <div className="navbar-nav">
          <button className={`nav-btn ${currentPage === 'dashboard' ? 'active' : ''}`} onClick={() => navigate('dashboard')}>
            ダッシュボード
          </button>
          <button className={`nav-btn ${currentPage === 'quizSetup' || currentPage === 'quiz' ? 'active' : ''}`} onClick={() => navigate('quizSetup')}>
            テスト
          </button>
          <button className={`nav-btn ${currentPage === 'flashcards' ? 'active' : ''}`} onClick={() => navigate('flashcards')}>
            カード
          </button>
          <button className={`nav-btn ${currentPage === 'leaderboard' ? 'active' : ''}`} onClick={() => navigate('leaderboard')}>
            ランキング
          </button>
          <button className={`nav-btn mock-nav-btn ${currentPage === 'mockTest' ? 'active' : ''}`} onClick={() => navigate('mockTest')}>
            🎓 Mock
          </button>
          <button
            className={`nav-btn admin-nav-btn ${currentPage === 'admin' ? 'active' : ''} ${isAdminMode ? 'unlocked' : ''}`}
            onClick={() => isAdminMode ? navigate('admin') : setShowAdminModal(true)}
            title={isAdminMode ? 'Admin Panel' : 'Admin kirish'}
          >
            {isAdminMode ? '⚙' : '🔒'}
          </button>
        </div>

        <div className="navbar-user">
          <button className="theme-toggle-btn" onClick={toggleTheme} title={theme === 'dark' ? 'Light mode' : 'Dark mode'} />
          <span className="user-coins-badge">🪙 {currentUser.stats?.coins || 0}</span>
          <span className="user-xp-badge">{rank.title} · {currentUser.stats?.totalXP || 0} XP</span>
          <div className="user-avatar">{currentUser.name.charAt(0).toUpperCase()}</div>
          <button className="btn-logout" onClick={logout}>ログアウト</button>
        </div>
      </nav>

      {showAdminModal && (
        <div className="admin-overlay" onClick={() => { setShowAdminModal(false); setPwd(''); }}>
          <div className="admin-login-modal" onClick={e => e.stopPropagation()}>
            <div className="admin-login-icon">⚙</div>
            <h3 className="admin-login-title">Admin Panel</h3>
            <p className="admin-login-sub">Kirish uchun parolni kiriting</p>
            <form onSubmit={handleAdminSubmit}>
              <input
                type="password"
                className={`admin-login-input ${pwdError ? 'error' : ''}`}
                value={pwd}
                onChange={e => setPwd(e.target.value)}
                placeholder="Parol"
                autoFocus
              />
              {pwdError && <div className="admin-login-error">Noto'g'ri parol</div>}
              <div className="admin-login-btns">
                <button type="button" className="btn-secondary" onClick={() => { setShowAdminModal(false); setPwd(''); }}>
                  Bekor
                </button>
                <button type="submit" className="btn-primary">Kirish →</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
