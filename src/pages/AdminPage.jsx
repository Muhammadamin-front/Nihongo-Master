import { useState } from 'react';
import { useApp } from '../context/AppContext';

const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
const CATEGORIES = ['kanji', 'grammar', 'reading'];
const CAT_LABELS = { kanji: '漢字 Kanji', grammar: '文法 Grammar', reading: '読解 Reading' };
const CAT_JP = { kanji: '漢字', grammar: '文法', reading: '読解' };

const EMPTY_FC = { word: '', reading: '', romaji: '', meaning: '', meaningUz: '', example: '', exampleMeaning: '', level: 'N3', type: 'kanji' };
const EMPTY_Q = { category: 'kanji', level: 'N3', question: '', hint: '', options: ['', '', '', ''], correct: 0, explanation: '' };

export default function AdminPage() {
  const {
    navigate, customQuestions, customFlashcards,
    addCustomQuestion, deleteCustomQuestion,
    addCustomFlashcard, deleteCustomFlashcard,
    adminLogout, users, grantMockTestPass,
  } = useApp();

  const [tab, setTab] = useState('flashcard');
  const [passGranted, setPassGranted] = useState(null);
  const [manageTab, setManageTab] = useState('questions');
  const [fcForm, setFcForm] = useState(EMPTY_FC);
  const [qForm, setQForm] = useState(EMPTY_Q);
  const [fcOk, setFcOk] = useState(false);
  const [qOk, setQOk] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const flash = (setter) => { setter(true); setTimeout(() => setter(false), 2000); };

  const handleFcSubmit = (e) => {
    e.preventDefault();
    if (!fcForm.word.trim() || !fcForm.meaning.trim()) return;
    addCustomFlashcard(fcForm);
    setFcForm(EMPTY_FC);
    flash(setFcOk);
  };

  const handleQSubmit = (e) => {
    e.preventDefault();
    if (!qForm.question.trim() || qForm.options.some(o => !o.trim())) return;
    addCustomQuestion(qForm);
    setQForm(EMPTY_Q);
    flash(setQOk);
  };

  const updateOption = (idx, val) =>
    setQForm(p => { const opts = [...p.options]; opts[idx] = val; return { ...p, options: opts }; });

  const handleDelete = (type, id) => {
    if (deleteConfirm === id) {
      type === 'q' ? deleteCustomQuestion(id) : deleteCustomFlashcard(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(prev => prev === id ? null : prev), 3000);
    }
  };

  return (
    <div className="page-container animate-fadeup">
      {/* Header */}
      <div className="admin-header">
        <div>
          <h1 className="page-title">⚙ Admin Panel</h1>
          <p className="page-subtitle">Kontent boshqaruv tizimi · Content Management</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-back" onClick={() => navigate('dashboard')}>← Dashboard</button>
          <button className="btn-danger" style={{ padding: '8px 16px', fontSize: 13 }} onClick={() => { adminLogout(); navigate('dashboard'); }}>
            🔒 Chiqish
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="admin-stats-row">
        <div className="admin-stat-box">
          <span className="admin-stat-num">{customQuestions.length}</span>
          <span className="admin-stat-lbl">Custom savollar</span>
        </div>
        <div className="admin-stat-box">
          <span className="admin-stat-num">{customFlashcards.length}</span>
          <span className="admin-stat-lbl">Custom flashcardlar</span>
        </div>
        <div className="admin-stat-box">
          <span className="admin-stat-num">{LEVELS.map(l => customQuestions.filter(q => q.level === l).length).join(' / ')}</span>
          <span className="admin-stat-lbl">N5 / N4 / N3 / N2 / N1</span>
        </div>
      </div>

      {/* Main tabs */}
      <div className="admin-tabs">
        {[
          { id: 'flashcard', label: '🃏 Flashcard' },
          { id: 'question', label: '📝 Savol' },
          { id: 'manage', label: `📋 Kontent (${customQuestions.length + customFlashcards.length})` },
          { id: 'users', label: `👥 Foydalanuvchilar (${users.length})` },
        ].map(t => (
          <button key={t.id} className={`admin-tab ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ── FLASHCARD FORM ── */}
      {tab === 'flashcard' && (
        <div className="admin-card">
          <h2 className="admin-section-title">🃏 Yangi Flashcard</h2>
          <form onSubmit={handleFcSubmit} className="admin-form">
            <div className="admin-row">
              <div className="admin-field">
                <label>So'z / Kanji <span className="req">*</span></label>
                <input value={fcForm.word} onChange={e => setFcForm(p => ({ ...p, word: e.target.value }))} placeholder="例: 準備" required />
              </div>
              <div className="admin-field">
                <label>O'qilishi (ひらがな)</label>
                <input value={fcForm.reading} onChange={e => setFcForm(p => ({ ...p, reading: e.target.value }))} placeholder="例: じゅんび" />
              </div>
              <div className="admin-field">
                <label>Romaji</label>
                <input value={fcForm.romaji} onChange={e => setFcForm(p => ({ ...p, romaji: e.target.value }))} placeholder="junbi" />
              </div>
            </div>
            <div className="admin-row">
              <div className="admin-field">
                <label>Ma'nosi (inglizcha) <span className="req">*</span></label>
                <input value={fcForm.meaning} onChange={e => setFcForm(p => ({ ...p, meaning: e.target.value }))} placeholder="preparation / getting ready" required />
              </div>
              <div className="admin-field">
                <label>Ma'nosi (o'zbekcha)</label>
                <input value={fcForm.meaningUz} onChange={e => setFcForm(p => ({ ...p, meaningUz: e.target.value }))} placeholder="tayyorlik" />
              </div>
            </div>
            <div className="admin-row">
              <div className="admin-field flex2">
                <label>Misol jumla (japoncha)</label>
                <input value={fcForm.example} onChange={e => setFcForm(p => ({ ...p, example: e.target.value }))} placeholder="試験の準備をしています。" />
              </div>
              <div className="admin-field flex2">
                <label>Misol tarjimasi</label>
                <input value={fcForm.exampleMeaning} onChange={e => setFcForm(p => ({ ...p, exampleMeaning: e.target.value }))} placeholder="I am preparing for the exam." />
              </div>
            </div>
            <div className="admin-row">
              <div className="admin-field">
                <label>Daraja</label>
                <select value={fcForm.level} onChange={e => setFcForm(p => ({ ...p, level: e.target.value }))}>
                  {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div className="admin-field">
                <label>Tur</label>
                <select value={fcForm.type} onChange={e => setFcForm(p => ({ ...p, type: e.target.value }))}>
                  <option value="kanji">漢字 (Kanji)</option>
                  <option value="vocab">語彙 (Lug'at)</option>
                </select>
              </div>
            </div>
            <button type="submit" className={`admin-submit ${fcOk ? 'ok' : ''}`}>
              {fcOk ? '✓ Flashcard qo\'shildi!' : '+ Flashcard qo\'shish'}
            </button>
          </form>
        </div>
      )}

      {/* ── QUESTION FORM ── */}
      {tab === 'question' && (
        <div className="admin-card">
          <h2 className="admin-section-title">📝 Yangi Savol</h2>
          <form onSubmit={handleQSubmit} className="admin-form">
            <div className="admin-row">
              <div className="admin-field">
                <label>Daraja</label>
                <select value={qForm.level} onChange={e => setQForm(p => ({ ...p, level: e.target.value }))}>
                  {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div className="admin-field">
                <label>Kategoriya</label>
                <select value={qForm.category} onChange={e => setQForm(p => ({ ...p, category: e.target.value }))}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{CAT_LABELS[c]}</option>)}
                </select>
              </div>
            </div>

            <div className="admin-field">
              <label>Savol matni <span className="req">*</span></label>
              <textarea
                value={qForm.question}
                onChange={e => setQForm(p => ({ ...p, question: e.target.value }))}
                rows={3}
                placeholder={'例: 「準備」の読み方は？\n\n(Reading uchun: matn + savol)'}
                required
              />
            </div>

            <div className="admin-field">
              <label>Maslahat (hint)</label>
              <input value={qForm.hint} onChange={e => setQForm(p => ({ ...p, hint: e.target.value }))} placeholder="Getting ready for something" />
            </div>

            <div className="admin-options-grid">
              {['A', 'B', 'C', 'D'].map((letter, idx) => (
                <div key={idx} className={`admin-field admin-opt-field ${qForm.correct === idx ? 'correct' : ''}`}>
                  <label>
                    Variant {letter}
                    {qForm.correct === idx && <span className="admin-correct-tag">✓ To'g'ri</span>}
                  </label>
                  <input
                    value={qForm.options[idx]}
                    onChange={e => updateOption(idx, e.target.value)}
                    placeholder={`Variant ${letter}`}
                    required
                  />
                </div>
              ))}
            </div>

            <div className="admin-field">
              <label>To'g'ri javob</label>
              <div className="admin-correct-row">
                {['A', 'B', 'C', 'D'].map((l, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`admin-correct-btn ${qForm.correct === i ? 'active' : ''}`}
                    onClick={() => setQForm(p => ({ ...p, correct: i }))}
                  >
                    {l}
                  </button>
                ))}
                <span className="admin-correct-hint">
                  Variant {['A','B','C','D'][qForm.correct]} tanlanган
                </span>
              </div>
            </div>

            <div className="admin-field">
              <label>Izoh (explanation)</label>
              <textarea
                value={qForm.explanation}
                onChange={e => setQForm(p => ({ ...p, explanation: e.target.value }))}
                rows={2}
                placeholder="準備 (じゅんび) = preparation / getting ready"
              />
            </div>

            <button type="submit" className={`admin-submit ${qOk ? 'ok' : ''}`}>
              {qOk ? '✓ Savol qo\'shildi!' : '+ Savol qo\'shish'}
            </button>
          </form>
        </div>
      )}

      {/* ── MANAGE ── */}
      {tab === 'manage' && (
        <div className="admin-manage">
          <div className="admin-manage-tabs">
            <button className={`admin-manage-tab ${manageTab === 'questions' ? 'active' : ''}`} onClick={() => setManageTab('questions')}>
              📝 Savollar ({customQuestions.length})
            </button>
            <button className={`admin-manage-tab ${manageTab === 'flashcards' ? 'active' : ''}`} onClick={() => setManageTab('flashcards')}>
              🃏 Flashcardlar ({customFlashcards.length})
            </button>
          </div>

          {manageTab === 'questions' && (
            <>
              {customQuestions.length === 0
                ? <div className="admin-empty">Hali custom savol yo'q. "Savol qo'shish" tabidan qo'shing.</div>
                : <div className="admin-item-list">
                    {customQuestions.map(q => (
                      <div key={q.id} className="admin-item">
                        <div className="admin-item-meta">
                          <span className="admin-badge-level">{q.level}</span>
                          <span className="admin-badge-cat">{CAT_JP[q.category]}</span>
                          {q.hint && <span className="admin-item-hint">💡 {q.hint}</span>}
                        </div>
                        <div className="admin-item-q">{q.question}</div>
                        <div className="admin-item-opts">
                          {q.options.map((opt, i) => (
                            <span key={i} className={`admin-item-opt ${q.correct === i ? 'ok' : ''}`}>
                              {['A','B','C','D'][i]}: {opt}
                            </span>
                          ))}
                        </div>
                        {q.explanation && <div className="admin-item-expl">📖 {q.explanation}</div>}
                        <button
                          className={`admin-del-btn ${deleteConfirm === q.id ? 'confirm' : ''}`}
                          onClick={() => handleDelete('q', q.id)}
                        >
                          {deleteConfirm === q.id ? '⚠ Tasdiqlash (yana bos)' : '🗑 O\'chirish'}
                        </button>
                      </div>
                    ))}
                  </div>
              }
            </>
          )}

          {manageTab === 'flashcards' && (
            <>
              {customFlashcards.length === 0
                ? <div className="admin-empty">Hali custom flashcard yo'q. "Flashcard qo'shish" tabidan qo'shing.</div>
                : <div className="admin-item-list admin-fc-list">
                    {customFlashcards.map(c => (
                      <div key={c.id} className="admin-item admin-fc-item">
                        <div className="admin-item-meta">
                          <span className="admin-badge-level">{c.level}</span>
                          <span className="admin-badge-cat">{c.type === 'kanji' ? '漢字' : '語彙'}</span>
                        </div>
                        <div className="admin-fc-word">{c.word}</div>
                        <div className="admin-fc-reading">{c.reading}{c.romaji ? ` (${c.romaji})` : ''}</div>
                        <div className="admin-fc-meaning">{c.meaning}{c.meaningUz ? ` · ${c.meaningUz}` : ''}</div>
                        {c.example && <div className="admin-fc-ex">{c.example}</div>}
                        <button
                          className={`admin-del-btn ${deleteConfirm === c.id ? 'confirm' : ''}`}
                          onClick={() => handleDelete('fc', c.id)}
                        >
                          {deleteConfirm === c.id ? '⚠ Tasdiqlash (yana bos)' : '🗑 O\'chirish'}
                        </button>
                      </div>
                    ))}
                  </div>
              }
            </>
          )}
        </div>
      )}
      {/* ── USERS TAB ── */}
      {tab === 'users' && (
        <div>
          <div className="admin-card">
            <h3 className="admin-section-title">👥 Barcha foydalanuvchilar</h3>
            <p style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 16 }}>
              Foydalanuvchiga Mock Imtihon uchun bepul ruxsat (pass) bering. Pass tangasiz imtihon topshirish imkonini beradi.
            </p>

            {users.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">👤</div>
                <p className="empty-state-text">Hali hech kim ro'yxatdan o'tmagan</p>
              </div>
            ) : (
              <div className="admin-users-list">
                {[...users].sort((a, b) => (b.stats?.totalXP || 0) - (a.stats?.totalXP || 0)).map(u => {
                  const xp = u.stats?.totalXP || 0;
                  const coins = u.stats?.coins || 0;
                  const passes = u.stats?.mockPasses || 0;
                  const mocks = u.stats?.mockTestsCompleted || 0;
                  const passed = u.stats?.mockTestsPassed || 0;
                  const isGranted = passGranted === u.id;

                  return (
                    <div key={u.id} className="admin-user-row">
                      <div className="admin-user-avatar">{u.name.charAt(0).toUpperCase()}</div>
                      <div className="admin-user-info">
                        <div className="admin-user-name">{u.name}</div>
                        <div className="admin-user-email">{u.email}</div>
                        <div className="admin-user-stats">
                          <span>⚡ {xp} XP</span>
                          <span>🪙 {coins}</span>
                          <span>🎓 {mocks} mock ({passed} o'tdi)</span>
                          {passes > 0 && <span style={{ color: 'var(--green)', fontWeight: 700 }}>🎫 {passes} pass</span>}
                        </div>
                      </div>
                      <button
                        className={`admin-pass-btn ${isGranted ? 'granted' : ''}`}
                        onClick={() => {
                          grantMockTestPass(u.id);
                          setPassGranted(u.id);
                          setTimeout(() => setPassGranted(p => p === u.id ? null : p), 2500);
                        }}
                      >
                        {isGranted ? '✓ Berildi!' : '🎫 Pass berish'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
