import React from 'react';
import { floorZones, timeSlots } from '../data/floorData.js';
import { calculateRisk } from '../utils/calculateRisk.js';

const riskLegends = [
  { level: 'low', label: '낮음' },
  { level: 'medium', label: '보통' },
  { level: 'high', label: '높음' },
  { level: 'very-high', label: '매우 높음' }
];

function FloorMap() {
  const [selectedTimeId, setSelectedTimeId] = React.useState('15-17');
  const classroomZones = floorZones.filter((zone) => zone.type === 'classroom');
  const selectedTime = timeSlots.find((timeSlot) => timeSlot.id === selectedTimeId);
  const highestRiskZone = classroomZones
    .map((zone) => ({
      ...zone,
      risk: calculateRisk(zone, selectedTimeId)
    }))
    .sort((a, b) => b.risk.score - a.risk.score)[0];

  return (
    <section className="section map-section">
      <div className="map-section__header">
        <div>
          <h2 className="section-title">시간대별 강의실 냄새 지도</h2>
          <p className="section-description">
            시간을 선택하면 6층 지도 위에서 강의실별 예상 냄새 정도가 색상과 점수로 바뀝니다.
          </p>
        </div>

        <div className="map-status">
          <span>현재 선택</span>
          <strong>{selectedTime?.label}</strong>
          <p>{highestRiskZone.name} 강의실 · {highestRiskZone.risk.label}</p>
        </div>
      </div>

      <div className="time-selector" aria-label="시간대 선택">
        {timeSlots.map((timeSlot) => (
          <button
            className={`time-selector__button ${selectedTimeId === timeSlot.id ? 'is-active' : ''}`}
            key={timeSlot.id}
            type="button"
            onClick={() => setSelectedTimeId(timeSlot.id)}
          >
            <strong>{timeSlot.label}</strong>
            <span>{timeSlot.description}</span>
          </button>
        ))}
      </div>

      <div className="floor-map">
        <div className="floor-map__stage" aria-label="6층 냄새 위험도 지도">
          <img className="floor-map__image" src="/floor6-map.jpg" alt="6층 평면도" />

          {classroomZones.map((zone) => {
            const risk = calculateRisk(zone, selectedTimeId);

            return (
              <div
                className={`floor-map__zone ${risk.level}`}
                key={zone.id}
                style={{
                  left: zone.x,
                  top: zone.y,
                  width: zone.width,
                  height: zone.height
                }}
              >
                <strong>{zone.name}</strong>
                {zone.id === 'room-608' && <em>최우선 관리</em>}
                <span>{risk.label}</span>
                <span>{risk.score}점</span>
              </div>
            );
          })}
        </div>

        <div className="floor-map__legend" aria-label="위험도 범례">
          {riskLegends.map((legend) => (
            <div className="floor-map__legend-item" key={legend.level}>
              <span className={`floor-map__legend-color ${legend.level}`} />
              <span>{legend.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FloorMap;
