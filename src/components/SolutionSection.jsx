import React from 'react';

function SolutionSection() {
  const solutions = [
    {
      title: '608 강의실 우선 관리',
      description: '설문 최다 언급 강의실이므로 환기, 탈취, 수업 직후 상태 점검을 가장 먼저 적용합니다.'
    },
    {
      title: '오후 3~5시 환기 강화',
      description: '냄새 피크 시간으로 응답된 오후 3~5시에 강의실 환기와 공기 순환을 집중합니다.'
    },
    {
      title: '화요일/수요일 수업 전후 점검',
      description: '냄새 피크 요일인 화요일과 수요일에는 수업 전후 강의실 상태를 우선 확인합니다.'
    },
    {
      title: '흡연 후 냄새 유입 방지 안내',
      description: '창문 개방 시 흡연 냄새가 유입될 수 있는 강의실에는 환기 방향과 이용 안내를 제공합니다.'
    },
    {
      title: '운동 직후 이용자 대상 환기/탈취 안내',
      description: '운동 직후 냄새 상황이 많이 응답된 만큼 수업 전후 환기와 개인 탈취 안내를 강화합니다.'
    },
    {
      title: 'AI 냄새 지수 알림 기능 확장',
      description: 'AI 알림 이용 의향이 92%로 높아 위험 시간대 사전 알림 기능으로 확장할 수 있습니다.'
    }
  ];

  return (
    <section className="section">
      <h2 className="section-title">해결 방안</h2>
      <p className="section-description">
        설문과 시간표 기반 위험도가 높은 강의실부터 관리 행동을 연결하면 냄새 문제를 더 빠르게 줄일 수 있습니다.
      </p>

      <div className="solution-grid">
        {solutions.map((solution) => (
          <article className="solution-card" key={solution.title}>
            <h3>{solution.title}</h3>
            <p>{solution.description}</p>
          </article>
        ))}
      </div>

      <p className="solution-closing">
        이 지도는 단순 시각화가 아니라, 강의실 냄새가 심해지기 전에 관리 우선순위를 정하는 데 활용될 수 있습니다.
      </p>
    </section>
  );
}

export default SolutionSection;
