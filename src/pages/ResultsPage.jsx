import { useApp } from '../context/AppContext';

const CAT_JP = { kanji: '漢字', grammar: '文法', reading: '読解' };

function getStars(score, total) {
  const pct = (score / total) * 100;
  if (pct >= 90) return 5;
  if (pct >= 75) return 4;
  if (pct >= 60) return 3;
  if (pct >= 40) return 2;
  return 1;
}

function getEmoji(score, total) {
  const pct = (score / total) * 100;
  if (pct >= 90) return '🎉';
  if (pct >= 70) return '😊';
  if (pct >= 50) return '🙂';
  if (pct >= 30) return '😅';
  return '😤';
}

function getMessage(score, total) {
  const pct = (score / total) * 100;
  if (pct >= 90) return '素晴らしい！ Ajoyib natija!';
  if (pct >= 70) return 'よくできました！ Yaxshi ishlading!';
  if (pct >= 50) return '頑張りましたね！ Yaxshi harakat!';
  if (pct >= 30) return 'もっと練習して！ Ko\'proq mashq qiling!';
  return 'まだまだ練習が必要！ Hali ko\'p mashq kerak!';
}

export default function ResultsPage() {
  const { navigate, pageParams } = useApp();
  const { level, category, score, total, xpGained, answers = [] } = pageParams || {};

  if (!level) { navigate('dashboard'); return null; }

  const stars = getStars(score, total);
  const pct = Math.round((score / total) * 100);

  return (
    <div className="results-page animate-fadeup">
      {/* Hero */}
      <div className="results-hero">
        <div className="results-emoji">{getEmoji(score, total)}</div>
        <h2 className="results-title">{getMessage(score, total)}</h2>

        <div className="stars-row">
          {[1,2,3,4,5].map(n => (
            <span key={n} className={`star ${n <= stars ? 'lit' : ''}`}>⭐</span>
          ))}
        </div>

        <div className="results-score-big">{score}/{total}</div>
        <div className="results-score-label">{pct}% to'g'ri · {level} {CAT_JP[category]}</div>

        <div className="results-xp">
          ⚡ +{xpGained} XP qo'shildi
        </div>
      </div>

      {/* Answer Review */}
      {answers.length > 0 && (
        <>
          <div style={{ marginBottom: 16 }}>
            <span className="section-title">Javoblar sharhi</span>
          </div>
          <div className="review-list">
            {answers.map((a, i) => (
              <div className="review-item" key={i}>
                <span className="review-icon">{a.correct ? '✅' : '❌'}</span>
                <div className="review-content">
                  <div className="review-question">{a.question.question}</div>
                  {!a.correct && (
                    <>
                      <div className="review-your-answer">
                        Sizning javobingiz: <span>{a.question.options[a.selected]}</span>
                      </div>
                      <div className="review-correct-answer">
                        To'g'ri javob: <span>{a.question.options[a.question.correct]}</span>
                      </div>
                    </>
                  )}
                  {a.question.explanation && (
                    <div className="review-explanation">{a.question.explanation}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Actions */}
      <div className="results-actions">
        <button className="btn-secondary" onClick={() => navigate('quizSetup', { level, category })}>
          🔄 Qayta urinish
        </button>
        <button className="btn-secondary" onClick={() => navigate('quizSetup')}>
          📚 Yangi test
        </button>
        <button className="btn-danger" onClick={() => navigate('dashboard')}>
          🏠 Dashboard
        </button>
      </div>
    </div>
  );
}
