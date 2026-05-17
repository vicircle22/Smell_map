import React from 'react';
import { floorZones } from '../data/floorData.js';
import { calculateRisk } from '../utils/calculateRisk.js';

function getHighestRiskZone() {
  return floorZones
    .map((zone) => ({
      ...zone,
      risk: calculateRisk(zone)
    }))
    .sort((a, b) => b.risk.score - a.risk.score)[0];
}

function getMostCrowdedZone() {
  return [...floorZones].sort((a, b) => b.scheduleLoad - a.scheduleLoad)[0];
}

function getMostMentionedZone() {
  return [...floorZones].sort((a, b) => b.surveyVotes - a.surveyVotes)[0];
}

function SummaryCards() {
  const highestRiskZone = getHighestRiskZone();
  const mostMentionedZone = getMostMentionedZone();
  const mostLoadedZone = getMostCrowdedZone();

  const cards = [
    {
      title: '설문 최다 언급 강의실',
      zoneName: mostMentionedZone.name,
      value: `${mostMentionedZone.surveyVotes}명 응답`,
      description: `AI 계산 결과도 ${highestRiskZone.name} 강의실이 ${highestRiskZone.risk.score}점으로 가장 높게 예측됩니다.`
    },
    {
      title: '냄새 위험 피크 시간',
      zoneName: '오후 3~5시',
      value: '9명, 38%',
      description: `시간표 사용량이 가장 높은 ${mostLoadedZone.name} 강의실과 설문 피크 시간이 겹칩니다.`
    },
    {
      title: 'AI 알림 이용 의향',
      zoneName: '예 22명',
      value: '92%',
      description: '응답자 대부분이 냄새 위험 시간대 사전 알림 기능에 긍정적으로 응답했습니다.'
    }
  ];

  return (
    <section className="summary-grid" aria-label="프로젝트 요약">
      {cards.map((card) => (
        <article className="summary-card" key={card.title}>
          <p className="summary-card__label">{card.title}</p>
          <h3 className="summary-card__zone">{card.zoneName}</h3>
          <p className="summary-card__value">{card.value}</p>
          <p className="summary-card__description">{card.description}</p>
        </article>
      ))}
    </section>
  );
}

export default SummaryCards;
