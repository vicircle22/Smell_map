import { classroomTimeRisk } from '../data/floorData.js';

const MAX_SURVEY_VOTES = 11;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function getRiskLevel(score) {
  if (score >= 75) {
    return {
      level: 'very-high',
      label: '매우 높음'
    };
  }

  if (score >= 55) {
    return {
      level: 'high',
      label: '높음'
    };
  }

  if (score >= 35) {
    return {
      level: 'medium',
      label: '보통'
    };
  }

  return {
    level: 'low',
    label: '낮음'
  };
}

export function calculateRisk(zone, selectedTimeId = '15-17') {
  const timeScore = classroomTimeRisk[zone.id]?.[selectedTimeId];

  if (typeof timeScore === 'number') {
    const normalizedScore = clamp(Math.round(timeScore), 0, 100);
    const risk = getRiskLevel(normalizedScore);

    return {
      score: normalizedScore,
      level: risk.level,
      label: risk.label
    };
  }

  const surveyScore = (zone.surveyVotes / MAX_SURVEY_VOTES) * 100;
  const scheduleScore = zone.scheduleLoad;
  const capacityScore = (zone.capacity / 70) * 100;
  const ventilationRisk = ((5 - zone.ventilationScore) / 4) * 100;

  const score = Math.round(
    surveyScore * 0.45 +
      scheduleScore * 0.3 +
      capacityScore * 0.15 +
      ventilationRisk * 0.1
  );
  const normalizedScore = clamp(score, 0, 100);
  const risk = getRiskLevel(normalizedScore);

  return {
    score: normalizedScore,
    level: risk.level,
    label: risk.label
  };
}
