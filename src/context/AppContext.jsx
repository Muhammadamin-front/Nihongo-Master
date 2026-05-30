import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import questionsData from '../data/questions';

const AppContext = createContext(null);

const STORAGE_KEYS = {
  USERS: 'nihongo_users',
  CURRENT_USER: 'nihongo_current_user',
  CUSTOM_QUESTIONS: 'nihongo_custom_questions',
  CUSTOM_FLASHCARDS: 'nihongo_custom_flashcards',
  THEME: 'nihongo_theme',
};

const ADMIN_PASSWORD = 'admin2024';

const defaultStats = () => ({
  totalXP: 0,
  totalQuizzes: 0,
  totalCorrect: 0,
  totalAnswered: 0,
  timeSpentSeconds: 0,
  coins: 0,
  mockTestsCompleted: 0,
  mockTestsPassed: 0,
  mockPasses: 0,
  quizHistory: [],
  savedWords: [],
  byLevel: {
    N5: { kanji: { correct: 0, total: 0 }, grammar: { correct: 0, total: 0 }, reading: { correct: 0, total: 0 } },
    N4: { kanji: { correct: 0, total: 0 }, grammar: { correct: 0, total: 0 }, reading: { correct: 0, total: 0 } },
    N3: { kanji: { correct: 0, total: 0 }, grammar: { correct: 0, total: 0 }, reading: { correct: 0, total: 0 } },
    N2: { kanji: { correct: 0, total: 0 }, grammar: { correct: 0, total: 0 }, reading: { correct: 0, total: 0 } },
    N1: { kanji: { correct: 0, total: 0 }, grammar: { correct: 0, total: 0 }, reading: { correct: 0, total: 0 } },
  }
});

export function AppProvider({ children }) {
  const [users, setUsers] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || []; } catch { return []; }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER)) || null; } catch { return null; }
  });

  const [currentPage, setCurrentPage] = useState(currentUser ? 'dashboard' : 'auth');
  const [pageParams, setPageParams] = useState({});
  const sessionStartRef = useRef(Date.now());
  const timerRef = useRef(null);

  const [customQuestions, setCustomQuestions] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_QUESTIONS) || '[]'); } catch { return []; }
  });
  const [customFlashcards, setCustomFlashcards] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_FLASHCARDS) || '[]'); } catch { return []; }
  });
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem(STORAGE_KEYS.THEME) || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem(STORAGE_KEYS.THEME, next);
  }, [theme]);

  const saveUsers = useCallback((updatedUsers) => {
    setUsers(updatedUsers);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(updatedUsers));
  }, []);

  const saveCurrentUser = useCallback((user) => {
    setCurrentUser(user);
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
      const updatedUsers = users.map(u => u.id === user.id ? user : u);
      if (!users.find(u => u.id === user.id)) updatedUsers.push(user);
      saveUsers(updatedUsers);
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  }, [users, saveUsers]);

  const flushSessionTime = useCallback(() => {
    if (!currentUser) return;
    const elapsed = Math.floor((Date.now() - sessionStartRef.current) / 1000);
    sessionStartRef.current = Date.now();
    const updated = {
      ...currentUser,
      stats: { ...currentUser.stats, timeSpentSeconds: (currentUser.stats.timeSpentSeconds || 0) + elapsed }
    };
    const updatedUsers = users.map(u => u.id === updated.id ? updated : u);
    saveUsers(updatedUsers);
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(updated));
    setCurrentUser(updated);
  }, [currentUser, users, saveUsers]);

  useEffect(() => {
    if (!currentUser) return;
    sessionStartRef.current = Date.now();
    timerRef.current = setInterval(flushSessionTime, 30000);
    return () => clearInterval(timerRef.current);
  }, [currentUser?.id]);

  const navigate = useCallback((page, params = {}) => {
    setCurrentPage(page);
    setPageParams(params);
  }, []);

  const register = useCallback((name, email, password) => {
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { ok: false, error: 'Bu email allaqachon ro\'yxatdan o\'tgan' };
    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      createdAt: Date.now(),
      stats: defaultStats()
    };
    const newUsers = [...users, newUser];
    saveUsers(newUsers);
    setCurrentUser(newUser);
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(newUser));
    sessionStartRef.current = Date.now();
    setCurrentPage('dashboard');
    return { ok: true };
  }, [users, saveUsers]);

  const login = useCallback((email, password) => {
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) return { ok: false, error: 'Email yoki parol noto\'g\'ri' };
    const withStats = { ...user, stats: user.stats || defaultStats() };
    setCurrentUser(withStats);
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(withStats));
    sessionStartRef.current = Date.now();
    setCurrentPage('dashboard');
    return { ok: true };
  }, [users]);

  const logout = useCallback(() => {
    flushSessionTime();
    clearInterval(timerRef.current);
    setCurrentUser(null);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    setCurrentPage('auth');
  }, [flushSessionTime]);

  const updateQuizResult = useCallback((level, category, correct, total, xpGained) => {
    if (!currentUser) return;
    const prev = currentUser.stats.byLevel[level][category];
    const historyEntry = { level, category, correct, total, xpGained, date: Date.now() };
    const updated = {
      ...currentUser,
      stats: {
        ...currentUser.stats,
        totalXP: currentUser.stats.totalXP + xpGained,
        totalQuizzes: currentUser.stats.totalQuizzes + 1,
        totalCorrect: currentUser.stats.totalCorrect + correct,
        totalAnswered: currentUser.stats.totalAnswered + total,
        coins: (currentUser.stats.coins || 0) + 10,
        quizHistory: [historyEntry, ...(currentUser.stats.quizHistory || [])].slice(0, 20),
        byLevel: {
          ...currentUser.stats.byLevel,
          [level]: {
            ...currentUser.stats.byLevel[level],
            [category]: { correct: prev.correct + correct, total: prev.total + total }
          }
        }
      }
    };
    saveCurrentUser(updated);
  }, [currentUser, saveCurrentUser]);

  const getLiveTime = useCallback(() => {
    const base = currentUser?.stats?.timeSpentSeconds || 0;
    const session = Math.floor((Date.now() - sessionStartRef.current) / 1000);
    return base + session;
  }, [currentUser]);

  const getAllUsers = useCallback(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || []; } catch { return []; }
  }, []);

  const saveWord = useCallback((wordData) => {
    if (!currentUser) return false;
    const existing = (currentUser.stats.savedWords || []);
    if (existing.find(w => w.word === wordData.word)) return false;
    const updated = {
      ...currentUser,
      stats: {
        ...currentUser.stats,
        savedWords: [{ ...wordData, savedAt: Date.now(), correctCount: 0, incorrectCount: 0 }, ...existing]
      }
    };
    saveCurrentUser(updated);
    return true;
  }, [currentUser, saveCurrentUser]);

  const removeWord = useCallback((wordId) => {
    if (!currentUser) return;
    const updated = {
      ...currentUser,
      stats: {
        ...currentUser.stats,
        savedWords: (currentUser.stats.savedWords || []).filter(w => w.id !== wordId)
      }
    };
    saveCurrentUser(updated);
  }, [currentUser, saveCurrentUser]);

  const updateWordProgress = useCallback((wordId, known) => {
    if (!currentUser) return;
    const updated = {
      ...currentUser,
      stats: {
        ...currentUser.stats,
        savedWords: (currentUser.stats.savedWords || []).map(w =>
          w.id === wordId
            ? { ...w, correctCount: w.correctCount + (known ? 1 : 0), incorrectCount: w.incorrectCount + (known ? 0 : 1), lastStudied: Date.now() }
            : w
        )
      }
    };
    saveCurrentUser(updated);
  }, [currentUser, saveCurrentUser]);

  // ── Admin & Custom Content ──────────────────────────────────────────
  const adminLogin = useCallback((password) => {
    if (password === ADMIN_PASSWORD) { setIsAdminMode(true); return true; }
    return false;
  }, []);

  const adminLogout = useCallback(() => setIsAdminMode(false), []);

  const getQuestionsWithCustom = useCallback((level, category, count = 10) => {
    const builtIn = questionsData[level]?.[category] || [];
    const custom = customQuestions.filter(q => q.level === level && q.category === category);
    const pool = [...builtIn, ...custom];
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
  }, [customQuestions]);

  const addCustomQuestion = useCallback((data) => {
    const newQ = { ...data, id: `cq-${Date.now()}`, isCustom: true };
    const updated = [...customQuestions, newQ];
    setCustomQuestions(updated);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_QUESTIONS, JSON.stringify(updated));
  }, [customQuestions]);

  const deleteCustomQuestion = useCallback((id) => {
    const updated = customQuestions.filter(q => q.id !== id);
    setCustomQuestions(updated);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_QUESTIONS, JSON.stringify(updated));
  }, [customQuestions]);

  const addCustomFlashcard = useCallback((data) => {
    const newCard = { ...data, id: `cf-${Date.now()}`, isCustom: true };
    const updated = [...customFlashcards, newCard];
    setCustomFlashcards(updated);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_FLASHCARDS, JSON.stringify(updated));
  }, [customFlashcards]);

  const deleteCustomFlashcard = useCallback((id) => {
    const updated = customFlashcards.filter(c => c.id !== id);
    setCustomFlashcards(updated);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_FLASHCARDS, JSON.stringify(updated));
  }, [customFlashcards]);

  const purchaseMockTest = useCallback((cost) => {
    if (!currentUser) return false;
    const passes = currentUser.stats.mockPasses || 0;
    const coins = currentUser.stats.coins || 0;
    if (passes > 0) {
      const updated = { ...currentUser, stats: { ...currentUser.stats, mockPasses: passes - 1 } };
      saveCurrentUser(updated);
      return true;
    }
    if (coins < cost) return false;
    const updated = { ...currentUser, stats: { ...currentUser.stats, coins: coins - cost } };
    saveCurrentUser(updated);
    return true;
  }, [currentUser, saveCurrentUser]);

  const grantMockTestPass = useCallback((userId) => {
    const allUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    const target = allUsers.find(u => u.id === userId);
    if (!target) return false;
    const updated = { ...target, stats: { ...target.stats, mockPasses: (target.stats?.mockPasses || 0) + 1 } };
    const newUsers = allUsers.map(u => u.id === userId ? updated : u);
    saveUsers(newUsers);
    if (currentUser?.id === userId) setCurrentUser(updated);
    return true;
  }, [currentUser, saveUsers]);

  const completeMockTest = useCallback((_level, _correct, _total, xpGained, passed) => {
    if (!currentUser) return;
    const updated = {
      ...currentUser,
      stats: {
        ...currentUser.stats,
        totalXP: currentUser.stats.totalXP + xpGained,
        mockTestsCompleted: (currentUser.stats.mockTestsCompleted || 0) + 1,
        mockTestsPassed: (currentUser.stats.mockTestsPassed || 0) + (passed ? 1 : 0),
      }
    };
    saveCurrentUser(updated);
  }, [currentUser, saveCurrentUser]);

  return (
    <AppContext.Provider value={{
      currentUser, users, currentPage, pageParams,
      navigate, register, login, logout,
      updateQuizResult, getLiveTime, getAllUsers,
      saveWord, removeWord, updateWordProgress,
      customQuestions, customFlashcards, isAdminMode,
      adminLogin, adminLogout, getQuestionsWithCustom,
      addCustomQuestion, deleteCustomQuestion,
      addCustomFlashcard, deleteCustomFlashcard,
      purchaseMockTest, completeMockTest, grantMockTestPass,
      theme, toggleTheme,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
