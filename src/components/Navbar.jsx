import { useApp } from '../context/AppContext';
import { getRank } from '../data/questions';

export default function Navbar() {
  const { currentUser, navigate, currentPage, logout } = useApp();
  if (!currentUser) return null;

  const rank = getRank(currentUser.stats?.totalXP || 0);

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => navigate('dashboard')}>
        <div className="navbar-logo">日</div>
        <span className="navbar-title">Nihongo<span>Master</span></span>
      </div>

      <div className="navbar-nav">
        <button
          className={`nav-btn ${currentPage === 'dashboard' ? 'active' : ''}`}
          onClick={() => navigate('dashboard')}
        >
          ダッシュボード
        </button>
        <button
          className={`nav-btn ${currentPage === 'quizSetup' || currentPage === 'quiz' ? 'active' : ''}`}
          onClick={() => navigate('quizSetup')}
        >
          テスト
        </button>
        <button
          className={`nav-btn ${currentPage === 'flashcards' ? 'active' : ''}`}
          onClick={() => navigate('flashcards')}
        >
          カード
        </button>
        <button
          className={`nav-btn ${currentPage === 'leaderboard' ? 'active' : ''}`}
          onClick={() => navigate('leaderboard')}
        >
          ランキング
        </button>
      </div>

      <div className="navbar-user">
        <span className="user-xp-badge">{rank.title} · {currentUser.stats?.totalXP || 0} XP</span>
        <div className="user-avatar">{currentUser.name.charAt(0).toUpperCase()}</div>
        <button className="btn-logout" onClick={logout}>ログアウト</button>
      </div>
    </nav>
  );
}
