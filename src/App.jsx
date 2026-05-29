import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import QuizSetup from './pages/QuizSetup';
import QuizPage from './pages/QuizPage';
import ResultsPage from './pages/ResultsPage';
import Leaderboard from './pages/Leaderboard';
import FlashcardsPage from './pages/FlashcardsPage';

function Router() {
  const { currentUser, currentPage } = useApp();

  if (!currentUser) return <AuthPage />;

  return (
    <>
      <Navbar />
      {currentPage === 'dashboard' && <Dashboard />}
      {currentPage === 'quizSetup' && <QuizSetup />}
      {currentPage === 'quiz' && <QuizPage />}
      {currentPage === 'results' && <ResultsPage />}
      {currentPage === 'leaderboard' && <Leaderboard />}
      {currentPage === 'flashcards' && <FlashcardsPage />}
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
}
