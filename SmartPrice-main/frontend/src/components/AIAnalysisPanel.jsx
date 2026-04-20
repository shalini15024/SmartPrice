import { verdictColors } from '../utils/helpers';

export default function AIAnalysisPanel({ analysis }) {
  if (!analysis) return null;
  const { verdict, bestDeal, runnerUp, tags = [], priceAlert, waitRecommendation, confidence } = analysis;

  return (
    <div className="ai-panel">
      <div className="ai-header">
        <span className="ai-badge">🤖 AI Analysis</span>
        <span className="ai-confidence" data-level={confidence}>{confidence} confidence</span>
      </div>
      <p className="ai-verdict">{verdict}</p>
      <p className="ai-alert">{priceAlert}</p>

      <div className="ai-deals">
        {bestDeal && (
          <div className="ai-deal best">
            <span className="deal-label">🏆 Best Deal</span>
            <strong>{bestDeal.store}</strong>
            <p>{bestDeal.reason}</p>
          </div>
        )}
        {runnerUp && (
          <div className="ai-deal runner">
            <span className="deal-label">🥈 Runner-up</span>
            <strong>{runnerUp.store}</strong>
            <p>{runnerUp.reason}</p>
          </div>
        )}
      </div>

      <div className="ai-tags">
        {tags.map(tag => {
          const style = verdictColors[tag] || { bg: '#1a1a2a', border: '#2a2a3d', text: '#7878a0' };
          return (
            <span key={tag} className="ai-tag" style={{ background: style.bg, borderColor: style.border, color: style.text }}>
              {tag}
            </span>
          );
        })}
        {waitRecommendation && (
          <span className="ai-tag" style={{ background: '#2a1a0f', borderColor: '#ff6b35', color: '#ff6b35' }}>
            ⏳ Consider Waiting
          </span>
        )}
      </div>
    </div>
  );
}