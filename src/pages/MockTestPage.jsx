import { useState, useEffect, useCallback, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { LEVEL_XP } from '../data/questions';
import { LISTENING_SECTIONS, TOTAL_LISTENING_Q } from '../data/listeningData';

const MOCK_COST = 50;
// Real N3: 文字語彙 30min (35q) + 文法読解 70min (39q) = 100min, 74q (without listening)
const MOCK_DURATION = 100 * 60;
const MOCK_PASS_RATE = 0.67;
const MOCK_Q = { kanji: 25, grammar: 15, reading: 10 };
const MOCK_TOTAL = MOCK_Q.kanji + MOCK_Q.grammar + MOCK_Q.reading; // 50

const LISTENING_DURATION = 40 * 60; // 40 min
const LISTENING_PASS_RATE = 0.60;

const LETTERS = ['A', 'B', 'C', 'D'];
const CAT_JP = { kanji: '漢字', grammar: '文法', reading: '読解' };
const CAT_NAMES = { kanji: "Kanji/Soʿz", grammar: 'Grammatika', reading: "Oʿqish" };
const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];

function formatCountdown(sec) {
  if (sec < 0) sec = 0;
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
}

export default function MockTestPage() {
  const { navigate, currentUser, getQuestionsWithCustom, purchaseMockTest, completeMockTest } = useApp();

  const [phase, setPhase] = useState('purchase');
  const [selectedLevel, setSelectedLevel] = useState('N3');

  // Written exam state
  const [questions, setQuestions] = useState([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(MOCK_DURATION);

  // Listening state
  const [lsSection, setLsSection] = useState(0);
  const [lsAnswers, setLsAnswers] = useState({});
  const [lsTimeLeft, setLsTimeLeft] = useState(LISTENING_DURATION);
  const [currentAudio, setCurrentAudio] = useState(null);
  const audioRef = useRef(null);

  // Results
  const [writtenResults, setWrittenResults] = useState(null);
  const [listeningResults, setListeningResults] = useState(null);

  const [buyError, setBuyError] = useState('');

  const stats = currentUser?.stats || {};
  const coins = stats.coins || 0;
  const mockPasses = stats.mockPasses || 0;

  const timeLeftRef = useRef(MOCK_DURATION);
  const lsTimeLeftRef = useRef(LISTENING_DURATION);
  useEffect(() => { timeLeftRef.current = timeLeft; }, [timeLeft]);
  useEffect(() => { lsTimeLeftRef.current = lsTimeLeft; }, [lsTimeLeft]);

  // Written exam timer
  useEffect(() => {
    if (phase !== 'exam') return;
    const t = setInterval(() => setTimeLeft(p => p > 0 ? p - 1 : 0), 1000);
    return () => clearInterval(t);
  }, [phase]);

  // Listening timer
  useEffect(() => {
    if (phase !== 'listening') return;
    const t = setInterval(() => setLsTimeLeft(p => p > 0 ? p - 1 : 0), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const submitWritten = useCallback(() => {
    let correct = 0;
    const byCategory = { kanji: { c: 0, t: 0 }, grammar: { c: 0, t: 0 }, reading: { c: 0, t: 0 } };
    questions.forEach(q => {
      const cat = q._cat;
      byCategory[cat].t++;
      if (answers[q.id] === q.correct) { correct++; byCategory[cat].c++; }
    });
    const passed = correct / MOCK_TOTAL >= MOCK_PASS_RATE;
    const timeUsed = MOCK_DURATION - timeLeftRef.current;
    setWrittenResults({ correct, total: MOCK_TOTAL, passed, byCategory, timeUsed });
    setLsTimeLeft(LISTENING_DURATION);
    setLsSection(0);
    setLsAnswers({});
    setPhase('listening');
  }, [questions, answers]);

  useEffect(() => {
    if (phase === 'exam' && timeLeft === 0) submitWritten();
  }, [phase, timeLeft, submitWritten]);

  const submitListening = useCallback(() => {
    let correct = 0;
    const bySec = {};
    LISTENING_SECTIONS.forEach(sec => {
      bySec[sec.id] = { correct: 0, total: sec.questions.length };
      sec.questions.forEach(q => {
        if (lsAnswers[q.id] === q.correct) { correct++; bySec[sec.id].correct++; }
      });
    });
    const passed = correct / TOTAL_LISTENING_Q >= LISTENING_PASS_RATE;
    const timeUsed = LISTENING_DURATION - lsTimeLeftRef.current;
    const res = { correct, total: TOTAL_LISTENING_Q, passed, bySec, timeUsed };
    setListeningResults(res);

    const wr = writtenResults || { correct: 0, xpBase: 0 };
    const xpBase = (LEVEL_XP[selectedLevel] || 20);
    const totalCorrect = (wr.correct || 0) + correct;
    const totalQ = MOCK_TOTAL + TOTAL_LISTENING_Q;
    const overallPassed = (wr.passed ?? false) && passed;
    const xpGained = overallPassed
      ? totalCorrect * xpBase * 2
      : totalCorrect * xpBase;
    completeMockTest(selectedLevel, totalCorrect, totalQ, xpGained, overallPassed);
    setPhase('results');
  }, [lsAnswers, writtenResults, selectedLevel, completeMockTest]);

  useEffect(() => {
    if (phase === 'listening' && lsTimeLeft === 0) submitListening();
  }, [phase, lsTimeLeft, submitListening]);

  const handlePurchase = () => {
    if (mockPasses <= 0 && coins < MOCK_COST) {
      setBuyError(`Yetarli tanga yoq! Sizda ${coins}, kerak ${MOCK_COST} tanga (yoki admin free pass berishi kerak)`);
      return;
    }
    const ok = purchaseMockTest(mockPasses > 0 ? 0 : MOCK_COST);
    if (!ok) { setBuyError('Xatolik yuz berdi'); return; }

    const kanji = getQuestionsWithCustom(selectedLevel, 'kanji', MOCK_Q.kanji).map(q => ({ ...q, _cat: 'kanji' }));
    const grammar = getQuestionsWithCustom(selectedLevel, 'grammar', MOCK_Q.grammar).map(q => ({ ...q, _cat: 'grammar' }));
    const reading = getQuestionsWithCustom(selectedLevel, 'reading', MOCK_Q.reading).map(q => ({ ...q, _cat: 'reading' }));

    setQuestions([...kanji, ...grammar, ...reading]);
    setAnswers({});
    setIdx(0);
    setTimeLeft(MOCK_DURATION);
    setWrittenResults(null);
    setListeningResults(null);
    setPhase('exam');
  };

  // ── PURCHASE SCREEN ─────────────────────────────────────────────────────
  if (phase === 'purchase') {
    return (
      <div className="page-container animate-fadeup">
        <button className="btn-back" onClick={() => navigate('dashboard')}>← Orqaga</button>

        <div className="mock-hero">
          <div className="mock-hero-icon">🎓</div>
          <h1 className="mock-hero-title">Mock Imtihon</h1>
          <p className="mock-hero-sub">Haqiqiy JLPT N3 imtihon formatida</p>
        </div>

        <div className="mock-purchase-card">
          <div className="mock-coin-balance">
            {mockPasses > 0
              ? <><span className="mock-coin-icon">🎫</span><span className="mock-coin-value" style={{ color: 'var(--green)' }}>{mockPasses}</span><span className="mock-coin-label">free pass</span></>
              : <><span className="mock-coin-icon">🪙</span><span className="mock-coin-value">{coins}</span><span className="mock-coin-label">tanga</span></>
            }
          </div>
          {mockPasses > 0
            ? <p className="mock-earn-hint" style={{ color: 'var(--green)' }}>✓ Admin tomonidan {mockPasses} ta bepul imtihon ruxsati berilgan!</p>
            : <p className="mock-earn-hint">Har bir oddiy test uchun +10🪙 olasiz</p>
          }

          <div className="mock-details">
            <div className="mock-detail-item"><span>✍</span>Yozish: {MOCK_TOTAL} savol ({MOCK_Q.kanji} Kanji + {MOCK_Q.grammar} Grammatika + {MOCK_Q.reading} O'qish) · 100 daqiqa</div>
            <div className="mock-detail-item"><span>🎧</span>Tinglash (聴解): {TOTAL_LISTENING_Q} savol · 5 bolim · 40 daqiqa</div>
            <div className="mock-detail-item"><span>🎯</span>O'tish: Yozish ≥67% VA Tinglash ≥60% (haqiqiy JLPT talabi)</div>
            <div className="mock-detail-item"><span>⚡</span>O'tsa 2× XP, o'tmasa 1× XP</div>
          </div>

          <div className="mock-level-select">
            <label className="mock-level-label">Daraja tanlang:</label>
            <div className="mock-level-btns">
              {LEVELS.map(l => (
                <button
                  key={l}
                  className={`mock-level-btn ${selectedLevel === l ? 'active' : ''} ${l === 'N3' ? 'focus' : ''}`}
                  onClick={() => { setSelectedLevel(l); setBuyError(''); }}
                >{l}</button>
              ))}
            </div>
          </div>

          {buyError && <div className="mock-error">{buyError}</div>}

          <button
            className={`mock-buy-btn ${mockPasses > 0 || coins >= MOCK_COST ? '' : 'disabled'}`}
            onClick={handlePurchase}
          >
            {mockPasses > 0
              ? '🎫 Free Pass · Imtihonni boshlash'
              : `🪙 ${MOCK_COST} tanga · Imtihonni boshlash`
            }
          </button>

          {mockPasses <= 0 && coins < MOCK_COST && (
            <p className="mock-need-more">Yana {MOCK_COST - coins}🪙 kerak — oddiy testlar yeching!</p>
          )}
        </div>

        {stats.mockTestsCompleted > 0 && (
          <div className="card" style={{ marginTop: 20 }}>
            <div className="section-header"><span className="section-title">Mock imtihon tarixi</span></div>
            <div className="mock-history-stats">
              <div className="mock-hs-item"><div className="mock-hs-value">{stats.mockTestsCompleted}</div><div className="mock-hs-label">Jami</div></div>
              <div className="mock-hs-item"><div className="mock-hs-value" style={{ color: 'var(--green)' }}>{stats.mockTestsPassed}</div><div className="mock-hs-label">O'tilgan ✓</div></div>
              <div className="mock-hs-item"><div className="mock-hs-value" style={{ color: 'var(--red)' }}>{stats.mockTestsCompleted - stats.mockTestsPassed}</div><div className="mock-hs-label">O'tilmagan ✗</div></div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── WRITTEN EXAM ────────────────────────────────────────────────────────
  if (phase === 'exam') {
    const q = questions[idx];
    if (!q) return null;
    const selected = answers[q.id];
    const answeredCount = Object.keys(answers).length;
    const isUrgent = timeLeft < 300;

    return (
      <div className="mock-exam-page">
        <div className="mock-exam-header">
          <div className="mock-exam-meta">
            <span className="mock-exam-level">{selectedLevel} Mock</span>
            <span className="mock-exam-cat">{CAT_JP[q._cat]}</span>
            <span className="mock-exam-progress">✍ {idx + 1} / {questions.length}</span>
          </div>
          <div className={`mock-timer ${isUrgent ? 'urgent' : ''}`}>⏱ {formatCountdown(timeLeft)}</div>
        </div>

        <div className="mock-progress-bar">
          <div className="mock-progress-fill" style={{ width: `${(answeredCount / questions.length) * 100}%` }} />
        </div>

        <div className="question-card">
          <div className="mock-q-category">{CAT_NAMES[q._cat]}</div>
          <div className="question-jp">{q.question}</div>
          {q.hint && <div className="question-hint">💡 {q.hint}</div>}
        </div>

        <div className="options-grid">
          {q.options.map((opt, i) => (
            <button
              key={i}
              className={`option-btn ${selected === i ? 'mock-selected' : ''}`}
              onClick={() => setAnswers(prev => ({ ...prev, [q.id]: i }))}
            >
              <span className="option-letter">{LETTERS[i]}</span>{opt}
            </button>
          ))}
        </div>

        <div className="mock-nav-row">
          <button className="btn-secondary" onClick={() => setIdx(i => i - 1)} disabled={idx === 0}>← Orqaga</button>
          <div className="mock-answered-count">{answeredCount} / {questions.length} javoblandi</div>
          {idx + 1 < questions.length
            ? <button className="btn-primary" onClick={() => setIdx(i => i + 1)}>Keyingisi →</button>
            : <button className="btn-primary" onClick={submitWritten}>✍ → 🎧 Tinglashga o'tish</button>
          }
        </div>

        <div className="mock-dots">
          {questions.map((q2, i) => (
            <button
              key={i}
              className={`mock-dot ${i === idx ? 'current' : ''} ${answers[q2.id] !== undefined ? 'answered' : ''}`}
              onClick={() => setIdx(i)}
              title={`${i + 1}. savol`}
            />
          ))}
        </div>
      </div>
    );
  }

  // ── LISTENING SECTION ───────────────────────────────────────────────────
  if (phase === 'listening') {
    const section = LISTENING_SECTIONS[lsSection];
    const isLastSection = lsSection === LISTENING_SECTIONS.length - 1;
    const isUrgent = lsTimeLeft < 120;
    const lsAnsweredCount = Object.keys(lsAnswers).length;

    const goNextSection = () => {
      if (isLastSection) { submitListening(); }
      else {
        setLsSection(s => s + 1);
        setCurrentAudio(null);
        if (audioRef.current) { audioRef.current.pause(); audioRef.current.src = ''; }
      }
    };

    return (
      <div className="mock-exam-page">
        <div className="mock-exam-header">
          <div className="mock-exam-meta">
            <span className="mock-exam-level">🎧 聴解</span>
            <span className="mock-exam-cat">{section.number} {section.typeJP}</span>
            <span className="mock-exam-progress">{lsSection + 1}/{LISTENING_SECTIONS.length}</span>
          </div>
          <div className={`mock-timer ${isUrgent ? 'urgent' : ''}`}>⏱ {formatCountdown(lsTimeLeft)}</div>
        </div>

        <div className="mock-progress-bar">
          <div className="mock-progress-fill" style={{ width: `${(lsAnsweredCount / TOTAL_LISTENING_Q) * 100}%` }} />
        </div>

        {/* Section info + Audio player */}
        <div className="ls-section-card">
          <div className="ls-section-header">
            <span className="ls-section-num">{section.number}</span>
            <div>
              <div className="ls-section-type">{section.typeJP} · {section.typeUz}</div>
              <div className="ls-section-desc">{section.descriptionUz}</div>
            </div>
          </div>

          <div className="ls-audio-player">
            <div className="ls-audio-label">🎧 {section.number} audio</div>
            <audio
              ref={el => { if (el && currentAudio !== section.audioFile) { audioRef.current = el; } }}
              src={section.audioFile}
              controls
              controlsList="nodownload"
              className="ls-audio-element"
              onPlay={() => setCurrentAudio(section.audioFile)}
            />
            <div className="ls-audio-hint">Audio bir necha marta tinglash mumkin</div>
          </div>
        </div>

        {/* Questions for this section */}
        <div className="ls-questions">
          {section.questions.map((q) => {
            const sel = lsAnswers[q.id];
            return (
              <div key={q.id} className={`ls-q-card ${sel !== undefined ? 'ls-q-answered' : ''}`}>
                <div className="ls-q-header">
                  <span className="ls-q-label">{q.label}</span>
                  <span className="ls-q-hint">{q.hint}</span>
                  {sel !== undefined && <span className="ls-q-check">✓</span>}
                </div>
                <div className="ls-options">
                  {q.options.map((opt, oi) => (
                    <button
                      key={oi}
                      className={`ls-option-btn ${sel === oi ? 'selected' : ''}`}
                      onClick={() => setLsAnswers(prev => ({ ...prev, [q.id]: oi }))}
                    >
                      <span className="ls-opt-num">{oi + 1}</span>
                      <span className="ls-opt-text">{opt}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mock-nav-row" style={{ padding: '16px 24px 32px' }}>
          <button className="btn-secondary" onClick={() => { setLsSection(s => s - 1); if (audioRef.current) audioRef.current.pause(); }} disabled={lsSection === 0}>
            ← Oldingi bolim
          </button>
          <div className="mock-answered-count">{lsAnsweredCount} / {TOTAL_LISTENING_Q} javoblandi</div>
          <button className="btn-primary" onClick={goNextSection}>
            {isLastSection ? '✓ Yakunlash' : `Keyingi bolim →`}
          </button>
        </div>
      </div>
    );
  }

  // ── RESULTS ──────────────────────────────────────────────────────────────
  if (phase === 'results' && writtenResults && listeningResults) {
    const wr = writtenResults;
    const lr = listeningResults;
    const overallPassed = wr.passed && lr.passed;
    const wrPct = Math.round((wr.correct / MOCK_TOTAL) * 100);
    const lrPct = Math.round((lr.correct / TOTAL_LISTENING_Q) * 100);

    const xpBase = LEVEL_XP[selectedLevel] || 20;
    const totalCorrect = wr.correct + lr.correct;
    const xpGained = overallPassed ? totalCorrect * xpBase * 2 : totalCorrect * xpBase;

    return (
      <div className="page-container animate-fadeup">
        <div className={`mock-results-hero ${overallPassed ? 'passed' : 'failed'}`}>
          <div className="mock-results-icon">{overallPassed ? '🎓' : '📚'}</div>
          <div className={`mock-result-badge ${overallPassed ? 'pass' : 'fail'}`}>
            {overallPassed ? "合格 · OTDINGIZ!" : "不合格 · OTMADINGIZ"}
          </div>
          <div className="mock-results-score">{wr.correct + lr.correct} / {MOCK_TOTAL + TOTAL_LISTENING_Q}</div>
          <div className="mock-results-xp">+{xpGained} XP qoshildi</div>
        </div>

        {/* Written breakdown */}
        <div className="mock-breakdown">
          <h3 className="mock-breakdown-title">
            ✍ Yozish · {wr.correct}/{MOCK_TOTAL} ({wrPct}%)
            <span style={{ marginLeft: 8, color: wr.passed ? 'var(--green)' : 'var(--red)', fontWeight: 700, fontSize: 13 }}>
              {wr.passed ? "✓ Oʿtdi" : "✗ Oʿtmadi"}
            </span>
          </h3>
          {Object.entries(wr.byCategory).map(([cat, data]) => {
            if (data.t === 0) return null;
            const pct = Math.round((data.c / data.t) * 100);
            return (
              <div key={cat} className="mock-breakdown-item">
                <span className="mock-bd-cat">{CAT_NAMES[cat]}</span>
                <div className="mock-bd-bar"><div className="mock-bd-fill" style={{ width: `${pct}%`, background: pct >= 60 ? 'var(--green)' : 'var(--red)' }} /></div>
                <span className="mock-bd-score">{data.c}/{data.t} ({pct}%)</span>
              </div>
            );
          })}
        </div>

        {/* Listening breakdown */}
        <div className="mock-breakdown">
          <h3 className="mock-breakdown-title">
            🎧 Tinglash · {lr.correct}/{TOTAL_LISTENING_Q} ({lrPct}%)
            <span style={{ marginLeft: 8, color: lr.passed ? 'var(--green)' : 'var(--red)', fontWeight: 700, fontSize: 13 }}>
              {lr.passed ? "✓ Oʿtdi" : "✗ Oʿtmadi"}
            </span>
          </h3>
          {LISTENING_SECTIONS.map(sec => {
            const d = lr.bySec[sec.id];
            const pct = d ? Math.round((d.correct / d.total) * 100) : 0;
            return (
              <div key={sec.id} className="mock-breakdown-item">
                <span className="mock-bd-cat">{sec.number}</span>
                <div className="mock-bd-bar"><div className="mock-bd-fill" style={{ width: `${pct}%`, background: pct >= 60 ? 'var(--green)' : 'var(--red)' }} /></div>
                <span className="mock-bd-score">{d?.correct ?? 0}/{d?.total ?? 0} ({pct}%)</span>
              </div>
            );
          })}
        </div>

        <div className="results-actions">
          <button className="btn-secondary" onClick={() => setPhase('purchase')}>🔄 Qayta topshirish</button>
          <button className="btn-danger" onClick={() => navigate('dashboard')}>🏠 Dashboard</button>
        </div>
      </div>
    );
  }

  return null;
}
