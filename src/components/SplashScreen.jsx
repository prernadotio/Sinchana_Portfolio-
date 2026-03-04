import React, { useEffect, useState } from 'react';
import '../styles/SplashScreen.css';

const SplashScreen = ({ onFinish }) => {
  const [phase, setPhase] = useState('enter'); // enter → text → exit

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('text'), 400);
    const t2 = setTimeout(() => setPhase('exit'), 2600);
    const t3 = setTimeout(() => onFinish(), 3300);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onFinish]);

  return (
    <div className={`splash ${phase}`}>
      <div className="splash__bg" />
      <div className="splash__grain" />

      <div className="splash__content">
        <div className="splash__hearts">
          <span>♡</span><span>♡</span><span>♡</span>
        </div>
        <p className="splash__sub">Welcome to</p>
        <h1 className="splash__title">
          <span className="splash__word">CREATIVE</span>
          <span className="splash__word splash__word--outline">PORTFOLIO</span>
        </h1>
        <p className="splash__name">Sinchana Poojary</p>
        <div className="splash__line" />
        <p className="splash__tagline">Learning today. Marketing Tomorrow's trends.</p>
      </div>

      <div className="splash__corner splash__corner--tl">✦</div>
      <div className="splash__corner splash__corner--tr">✦</div>
      <div className="splash__corner splash__corner--bl">✦</div>
      <div className="splash__corner splash__corner--br">✦</div>
    </div>
  );
};

export default SplashScreen;