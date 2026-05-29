import { useState, useMemo, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { builtinCards } from '../data/flashcards';

const TABS = [
  { id: 'saved', label: '💾 Saqlangan', jp: '保存済み' },
  { id: 'custom', label: '⚙ Custom', jp: 'カスタム' },
  { id: 'N5', label: 'N5', jp: '初級' },
  { id: 'N4', label: 'N4', jp: '初中級' },
  { id: 'N3', label: 'N3 ⭐', jp: '中級', focus: true },
  { id: 'N2', label: 'N2', jp: '上級' },
  { id: 'N1', label: 'N1', jp: '超上級' },
];

function FlashCard({ card, onKnown, onUnknown, current, total }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="fc-study-wrapper">
      <div className="fc-progress-row">
        <span className="fc-counter">{current} / {total}</span>
        <div className="fc-progress-bar">
          <div className="fc-progress-fill" style={{ width: `${(current / total) * 100}%` }} />
        </div>
      </div>

      <div className={`fc-card ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(f => !f)}>
        <div className="fc-card-inner">
          {/* Front */}
          <div className="fc-front">
            <div className="fc-type-badge">{card.type === 'kanji' ? '漢字' : '語彙'}</div>
            <div className="fc-word">{card.word}</div>
            <div className="fc-level-tag">{card.level || ''}</div>
            <div className="fc-flip-hint">タップして確認 · Tekshirish uchun bosing</div>
          </div>

          {/* Back */}
          <div className="fc-back">
            <div className="fc-reading">{card.reading}</div>
            <div className="fc-romaji">{card.romaji}</div>
            <div className="fc-meaning">{card.meaning}</div>
            {card.meaningUz && <div className="fc-meaning-uz">🇺🇿 {card.meaningUz}</div>}
            {card.example && (
              <div className="fc-example">
                <div className="fc-example-jp">{card.example}</div>
                {card.exampleMeaning && <div className="fc-example-en">{card.exampleMeaning}</div>}
              </div>
            )}
            {!flipped && null}
          </div>
        </div>
      </div>

      {flipped && (
        <div className="fc-actions animate-fadein">
          <button className="fc-btn-wrong" onClick={() => { setFlipped(false); onUnknown(); }}>
            ✗ Bilmayman
          </button>
          <button className="fc-btn-known" onClick={() => { setFlipped(false); onKnown(); }}>
            ✓ Bilaman
          </button>
        </div>
      )}

      {!flipped && (
        <div className="fc-actions">
          <div className="fc-flip-msg">Kartani ag'daring, so'ng baholang</div>
        </div>
      )}
    </div>
  );
}

function StudyResults({ known, unknown, total, onRetry, onDone }) {
  const pct = Math.round((known / total) * 100);
  return (
    <div className="fc-results animate-fadeup">
      <div className="fc-results-emoji">{pct >= 80 ? '🎉' : pct >= 50 ? '😊' : '💪'}</div>
      <h3 className="fc-results-title">O'rganish tugadi!</h3>
      <div className="fc-results-score">{known} / {total}</div>
      <div className="fc-results-pct">{pct}% bilasiz</div>
      <div className="fc-results-row">
        <div className="fc-results-stat known">✓ Bilaman: {known}</div>
        <div className="fc-results-stat unknown">✗ Bilmayman: {unknown}</div>
      </div>
      <div className="fc-results-actions">
        {unknown > 0 && (
          <button className="btn-secondary" onClick={onRetry}>🔄 Bilmaganlarni qayta</button>
        )}
        <button className="btn-danger" onClick={onDone}>✓ Tayyor</button>
      </div>
    </div>
  );
}

export default function FlashcardsPage() {
  const { currentUser, removeWord, updateWordProgress, customFlashcards } = useApp();
  const [activeTab, setActiveTab] = useState('N3');
  const [studying, setStudying] = useState(false);
  const [studyCards, setStudyCards] = useState([]);
  const [studyIdx, setStudyIdx] = useState(0);
  const [knownIds, setKnownIds] = useState([]);
  const [unknownIds, setUnknownIds] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const savedWords = currentUser?.stats?.savedWords || [];

  const displayCards = useMemo(() => {
    if (activeTab === 'saved') return savedWords;
    if (activeTab === 'custom') return customFlashcards;
    return builtinCards[activeTab] || [];
  }, [activeTab, savedWords, customFlashcards]);

  const startStudy = useCallback((cards) => {
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setStudyCards(shuffled);
    setStudyIdx(0);
    setKnownIds([]);
    setUnknownIds([]);
    setShowResults(false);
    setStudying(true);
  }, []);

  const handleKnown = useCallback(() => {
    const card = studyCards[studyIdx];
    setKnownIds(p => [...p, card.id]);
    if (activeTab === 'saved') updateWordProgress(card.id, true);
    if (studyIdx + 1 >= studyCards.length) setShowResults(true);
    else setStudyIdx(i => i + 1);
  }, [studyCards, studyIdx, activeTab, updateWordProgress]);

  const handleUnknown = useCallback(() => {
    const card = studyCards[studyIdx];
    setUnknownIds(p => [...p, card.id]);
    if (activeTab === 'saved') updateWordProgress(card.id, false);
    if (studyIdx + 1 >= studyCards.length) setShowResults(true);
    else setStudyIdx(i => i + 1);
  }, [studyCards, studyIdx, activeTab, updateWordProgress]);

  const retryUnknown = useCallback(() => {
    const unknownCards = studyCards.filter(c => unknownIds.includes(c.id));
    startStudy(unknownCards);
  }, [studyCards, unknownIds, startStudy]);

  if (studying) {
    if (showResults) {
      return (
        <div className="page-container">
          <StudyResults
            known={knownIds.length}
            unknown={unknownIds.length}
            total={studyCards.length}
            onRetry={retryUnknown}
            onDone={() => setStudying(false)}
          />
        </div>
      );
    }
    return (
      <div className="page-container">
        <button className="btn-back" style={{ marginBottom: 20 }} onClick={() => setStudying(false)}>
          ← To'xtatish
        </button>
        <FlashCard
          card={studyCards[studyIdx]}
          current={studyIdx + 1}
          total={studyCards.length}
          onKnown={handleKnown}
          onUnknown={handleUnknown}
        />
      </div>
    );
  }

  return (
    <div className="page-container animate-fadeup">
      <div className="page-header">
        <h1 className="page-title">フラッシュカード · Flashcardlar</h1>
        <p className="page-subtitle">Kanji va so'zlarni yodlang</p>
      </div>

      {/* Tabs */}
      <div className="fc-tabs">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`fc-tab ${activeTab === t.id ? 'active' : ''} ${t.focus ? 'focus' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
            <span className="fc-tab-sub">{t.jp}</span>
          </button>
        ))}
      </div>

      {/* Header row */}
      <div className="fc-list-header">
        <span className="fc-list-count">
          {displayCards.length} ta karta
        </span>
        <button
          className="fc-study-btn"
          onClick={() => startStudy(displayCards)}
          disabled={displayCards.length === 0}
        >
          ▶ O'rganishni boshlash
        </button>
      </div>

      {/* Empty state */}
      {displayCards.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">{activeTab === 'saved' ? '💾' : '📚'}</div>
          <p className="empty-state-text">
            {activeTab === 'saved'
              ? 'Hali so\'z saqlanmagan. Test yechar ekan, 💾 tugmasini bosing!'
              : 'Bu darajada kartalar topilmadi'}
          </p>
        </div>
      )}

      {/* Card Grid */}
      {displayCards.length > 0 && (
        <div className="fc-grid">
          {displayCards.map(card => (
            <div key={card.id} className="fc-grid-card">
              <div className="fc-grid-top">
                <span className="fc-grid-type">{card.type === 'kanji' ? '漢' : '語'}</span>
                {activeTab === 'saved' && card.level && (
                  <span className="fc-grid-level">{card.level}</span>
                )}
                {activeTab === 'saved' && (
                  <button
                    className="fc-remove-btn"
                    onClick={() => removeWord(card.id)}
                    title="O'chirish"
                  >
                    ✕
                  </button>
                )}
              </div>
              <div className="fc-grid-word">{card.word}</div>
              <div className="fc-grid-reading">{card.reading}</div>
              <div className="fc-grid-meaning">{card.meaning}</div>
              {activeTab === 'saved' && (card.correctCount > 0 || card.incorrectCount > 0) && (
                <div className="fc-grid-stats">
                  <span className="fc-stat-known">✓{card.correctCount}</span>
                  <span className="fc-stat-unknown">✗{card.incorrectCount}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
