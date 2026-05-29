import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { LEVEL_XP } from '../data/questions';
import { extractVocabFromQuestion } from '../data/flashcards';

const LETTERS = ['A', 'B', 'C', 'D'];
const CAT_JP = { kanji: '漢字', grammar: '文法', reading: '読解' };

export default function QuizPage() {
  const { navigate, pageParams, updateQuizResult, saveWord, currentUser, getQuestionsWithCustom } = useApp();
  const { level = 'N3', category = 'kanji' } = pageParams || {};

  const [questions] = useState(() => getQuestionsWithCustom(level, category, 10));
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [savedThisQ, setSavedThisQ] = useState(false);

  const q = questions[idx];

  useEffect(() => {
    setRevealed(false);
    setSelected(null);
    setAnswered(false);
    setSavedThisQ(false);
  }, [idx]);

  const alreadySaved = currentUser?.stats?.savedWords?.some(w => w.fromQuestion === q?.id);

  const handleSave = useCallback(() => {
    const vocab = extractVocabFromQuestion(q, level);
    if (!vocab) return;
    const ok = saveWord(vocab);
    if (ok) setSavedThisQ(true);
  }, [q, level, saveWord]);

  const handleSelect = useCallback((optIdx) => {
    if (answered || !revealed) return;
    setSelected(optIdx);
    setAnswered(true);
    const correct = optIdx === q.correct;
    if (correct) setScore(s => s + 1);
    setAnswers(prev => [...prev, { question: q, selected: optIdx, correct }]);
  }, [answered, revealed, q]);

  const handleNext = useCallback(() => {
    if (idx + 1 >= questions.length) {
      // answers state already includes current question (set in handleSelect)
      const finalAnswers = answers.some(a => a.question.id === q.id)
        ? answers
        : [...answers, { question: q, selected, correct: selected === q.correct }];
      const finalScore = finalAnswers.filter(a => a.correct).length;
      const earned = finalScore * LEVEL_XP[level];
      updateQuizResult(level, category, finalScore, questions.length, earned);
      navigate('results', { level, category, score: finalScore, total: questions.length, xpGained: earned, answers: finalAnswers });
    } else {
      setIdx(i => i + 1);
    }
  }, [idx, questions, selected, q, answers, level, category, navigate, updateQuizResult]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        if (!revealed) { setRevealed(true); return; }
        if (answered) handleNext();
      }
      if (revealed && !answered && ['1','2','3','4'].includes(e.key)) {
        handleSelect(parseInt(e.key) - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [revealed, answered, handleNext, handleSelect]);

  if (!q) return null;

  const progress = ((idx) / questions.length) * 100;

  return (
    <div className="quiz-page animate-fadeup">
      {/* Header */}
      <div className="quiz-header">
        <button className="btn-back" onClick={() => navigate('quizSetup')}>
          ← Orqaga
        </button>
        <div className="quiz-meta">
          <div className="quiz-meta-top">
            <span className="quiz-level-badge">{level}</span>
            <span className="quiz-cat-badge">{CAT_JP[category]}</span>
            <span className="quiz-counter">{idx + 1} / {questions.length}</span>
          </div>
          <div className="quiz-progress-bar">
            <div className="quiz-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="question-card">
        <div className="question-jp">{q.question}</div>
        {q.hint && <div className="question-hint">💡 {q.hint}</div>}
      </div>

      {/* Options with blur */}
      <div className="options-wrapper">
        {!revealed && (
          <div className="options-reveal-overlay">
            <button className="btn-reveal" onClick={() => setRevealed(true)}>
              <span>👁</span>
              回答を見る &nbsp;—&nbsp; Javoblarni ko'rish
            </button>
            <span className="reveal-hint">Space tugmasini bosish ham mumkin</span>
          </div>
        )}
        <div className={`options-grid ${!revealed ? 'blurred' : ''}`}>
          {q.options.map((opt, i) => {
            let cls = 'option-btn';
            if (answered) {
              if (i === q.correct) cls += ' correct';
              else if (i === selected && selected !== q.correct) cls += ' wrong';
            }
            return (
              <button
                key={i}
                className={cls}
                onClick={() => handleSelect(i)}
                disabled={answered || !revealed}
              >
                <span className="option-letter">{LETTERS[i]}</span>
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Explanation + Save */}
      {answered && (
        <>
          {q.explanation && (
            <div className="explanation-box">
              <strong>✓ Izoh:</strong> {q.explanation}
            </div>
          )}
          {extractVocabFromQuestion(q, level) && (
            <button
              className={`btn-save-word ${savedThisQ || alreadySaved ? 'saved' : ''}`}
              onClick={handleSave}
              disabled={savedThisQ || alreadySaved}
            >
              {savedThisQ || alreadySaved ? '✓ Saqlandi' : '💾 Flashcard sifatida saqlash'}
            </button>
          )}
        </>
      )}

      {/* Footer */}
      <div className="quiz-footer">
        <div className="quiz-score-inline">
          To'g'ri: <strong>{score}</strong> / {idx + (answered ? 1 : 0)}
        </div>
        <button
          className="btn-next"
          onClick={handleNext}
          disabled={!answered}
        >
          {idx + 1 >= questions.length ? 'Natijalarni ko\'rish 🏁' : 'Keyingisi →'}
        </button>
      </div>
    </div>
  );
}
