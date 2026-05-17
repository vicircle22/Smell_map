import React from 'react';
import { aiInsights } from '../data/aiInsights.js';

function AiInsightSection() {
  return (
    <section className="section">
      <h2 className="section-title">AI 분석 인사이트</h2>
      <p className="section-description">
        설문 24명의 응답, 시간표 기반 사용량, 수용 인원, 환기 체감 점수를 함께 반영한 강의실별 정적 분석입니다.
      </p>

      <div className="ai-insight-grid">
        {aiInsights.map((insight) => (
          <article
            className={`ai-insight-card ${insight.id === 'room-608' ? 'ai-insight-card--priority' : ''}`}
            key={insight.id}
          >
            <div className="ai-insight-card__header">
              <h3>{insight.zoneName} 강의실</h3>
              {insight.priority && <span>{insight.priority}</span>}
            </div>
            <p className="ai-insight-card__summary">{insight.summary}</p>

            <div className="ai-insight-card__block">
              <h4>주요 원인</h4>
              <div className="ai-tag-list">
                {insight.cause.map((cause) => (
                  <span className="ai-tag" key={cause}>{cause}</span>
                ))}
              </div>
            </div>

            <div className="ai-insight-card__block">
              <h4>추천 해결 방안</h4>
              <ul>
                {insight.recommendation.map((recommendation) => (
                  <li key={recommendation}>{recommendation}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default AiInsightSection;
