import React, { useEffect, useRef, useState } from 'react';
import { ECOSYSTEM_STATS } from '../data/statsData';
import StatCounter from './StatCounter';

function useInView(ref) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
        }
      },
      { threshold: 0.25, rootMargin: '0px 0px -100px 0px' }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
  return seen;
}

export default function StatOrbs() {
  const ref = useRef(null);
  const seen = useInView(ref);

  return (
    <>
      <style>{`
        @keyframes orbFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-14px) } }
        @keyframes bridgeFlow { from { stroke-dashoffset: 40 } to { stroke-dashoffset: 0 } }
        .orb-field { position: relative; height: clamp(400px, 36vw, 540px); }
        .orb-wrap {
          position: absolute;
          opacity: 0;
          transform: translateY(90px) scale(0.78);
          filter: blur(14px);
          transition: opacity 1.4s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 1.5s cubic-bezier(0.16, 1, 0.3, 1),
                      filter 1.4s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: opacity, transform, filter;
          cursor: default;
        }
        .orb-wrap.in {
          opacity: 1;
          transform: translateY(0) scale(1);
          filter: blur(0);
        }
        .orb {
          width: clamp(130px, 12vw, 180px);
          aspect-ratio: 1;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: #fff;
          font-family: var(--font-sans);
          animation: orbFloat 6s ease-in-out infinite;
          cursor: default;
          user-select: none;
        }
        .orb-n { font-weight: 700; font-size: clamp(26px, 2.6vw, 40px); letter-spacing: -0.035em; line-height: 1; margin-bottom: 8px; }
        .orb-l { font-weight: 500; font-size: clamp(11px, 0.95vw, 14px); line-height: 1.35; letter-spacing: -0.01em; padding: 0 14px; }
        @media (max-width: 720px) {
          .orb-field { height: auto; display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; }
          .orb-wrap { position: static; }
        }
      `}</style>
      <noscript>
        <style>{`.orb-wrap { opacity: 1 !important; transform: none !important; filter: none !important; }`}</style>
      </noscript>

      {/* Stat orbs */}
      <section
        className="stat-orbs-section"
        style={{
          padding: 'clamp(90px, 14vh, 200px) 0 clamp(80px, 12vw, 160px)',
          position: 'relative',
        }}
      >
        <div ref={ref} className="container orb-field">
          {ECOSYSTEM_STATS.map((s, i) => (
            <div
              key={s.key}
              className={`orb-wrap ${seen ? 'in' : ''}`}
              style={{
                transitionDelay: `${i * 0.18 + 0.15}s`,
                left: s.left,
                top: s.top,
              }}
            >
              <div
                className="orb"
                style={{
                  background: s.orbColor,
                  animationDelay: s.floatDelay,
                  animationDuration: s.floatDuration,
                  boxShadow: `0 20px 60px -20px ${s.orbColor}88`,
                }}
              >
                <div className="orb-n">
                  <StatCounter value={s.value} suffix={s.suffix} active={seen} duration={1600} />
                </div>
                <div className="orb-l">{s.orbLabel[0]}<br />{s.orbLabel[1]}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
