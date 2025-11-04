/**
 * 환영 메시지 컴포넌트
 *
 * 책임:
 * - 사용자 환영 메시지 표시
 * - 로고 표시
 */

import React from 'react';

const WelcomeMessage = () => {
  return (
    <div
      className="font-display text-text-200 w-full flex items-center justify-center transition-opacity duration-300 ease-in"
      style={{
        fontSize: "clamp(1.5rem, 1rem + 1.5vw, 2rem)",
        lineHeight: "1.4",
        gap: "0.625rem",
        transform: "translateX(-2rem)",
      }}
    >
      {/* 로고 */}
      <div className="flex-shrink-0">
        <div className="w-24 h-24 md:w-32 md:h-32">
          <img
            src="/images/logo.png"
            alt="Logo"
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* 환영 텍스트 */}
      <div className="select-none" style={{ marginLeft: "-2.6rem" }}>
        Hello, Journalist
      </div>
    </div>
  );
};

export default WelcomeMessage;
