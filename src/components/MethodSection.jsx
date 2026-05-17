import React from 'react';

function MethodSection() {
  const steps = [
    '설문 24명의 응답을 바탕으로 강의실별 언급 수를 계산했다.',
    '시간표 사진을 바탕으로 강의실별 사용량을 0~100 점수로 환산했다.',
    '강의실 수용 인원을 위험도 계산에 반영했다.',
    '환기 체감 점수를 환기 부족도 점수로 변환해 반영했다.'
  ];

  return (
    <section className="section">
      <h2 className="section-title">AI 예측 방식</h2>
      <p className="section-description">
        실제 설문조사 결과와 강의실 시간표를 바탕으로 강의실별 냄새 위험도를 계산합니다. 현재 버전은
        실제 AI API를 호출하지 않는 규칙 기반 AI 예측 프로토타입입니다.
      </p>

      <div className="method-formula">
        냄새 위험도 = 설문 언급 점수 45% + 시간표 사용량 30% + 수용 인원 15% + 환기 부족도 10%
      </div>

      <div className="method-steps">
        {steps.map((step, index) => (
          <article className="method-step" key={step}>
            <span className="method-step__number">{index + 1}</span>
            <p>{step}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default MethodSection;
