import React from 'react';

function Header() {
  return (
    <header className="header">
      <p className="header__eyebrow">AI로 냄새를 없앤다면?</p>
      <h1 className="header__title">6층 냄새 위험도 예측 지도</h1>
      <p className="header__subtitle">
        시간대를 선택하면 6층 지도 위에서 강의실별 예상 냄새 정도를 바로 확인할 수 있는 정적 웹 프로토타입입니다.
      </p>
    </header>
  );
}

export default Header;
