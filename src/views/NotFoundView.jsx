import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundView() {
  return (
    <main className="not-found-page">
      <style>{`
        .not-found-page {
          min-height: calc(100vh - 120px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 150px clamp(24px, 5vw, 64px) 120px;
          background: radial-gradient(ellipse at 50% 35%, rgba(255, 171, 0, 0.07) 0%, rgba(20, 20, 20, 0) 65%),
                      var(--bg-off-black, #141414);
          color: var(--color-ivory, #FAF8F5);
          font-family: var(--font-sans, 'Inter', sans-serif);
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .not-found-inner {
          max-width: 620px;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .not-found-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'Space Grotesk', monospace;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #FFAB00;
          background: rgba(255, 171, 0, 0.1);
          border: 1px solid rgba(255, 171, 0, 0.25);
          padding: 6px 14px;
          border-radius: 9999px;
          margin-bottom: 28px;
        }

        .not-found-code {
          font-family: var(--font-display, 'Space Grotesk', sans-serif);
          font-size: clamp(72px, 12vw, 148px);
          font-weight: 700;
          line-height: 0.95;
          letter-spacing: -0.045em;
          color: rgba(255, 255, 255, 0.14);
          margin: 0 0 12px 0;
          user-select: none;
        }

        .not-found-title {
          font-family: var(--font-display, 'Space Grotesk', sans-serif);
          font-size: clamp(32px, 4.5vw, 54px);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.03em;
          color: #FFFFFF;
          margin: 0 0 18px 0;
        }

        .not-found-desc {
          font-size: clamp(15px, 1.25vw, 18px);
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.62);
          margin: 0 0 40px 0;
          max-width: 460px;
        }

        .not-found-home-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 34px;
          border-radius: 9999px;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 15px;
          font-weight: 600;
          letter-spacing: -0.01em;
          text-decoration: none;
          color: #0A0A0C;
          background: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.9);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
                      background-color 0.2s ease,
                      box-shadow 0.25s ease;
        }

        .not-found-home-btn:hover {
          background: #FFAB00;
          border-color: #FFAB00;
          transform: translateY(-2px);
          box-shadow: 0 14px 36px rgba(255, 171, 0, 0.28);
        }

        .not-found-home-btn:active {
          transform: scale(0.97);
        }
      `}</style>

      <div className="not-found-inner">
        <span className="not-found-badge">Error 404</span>
        <div className="not-found-code" aria-hidden="true">404</div>
        <h1 className="not-found-title">Page not found</h1>
        <p className="not-found-desc">
          The page you are looking for doesn’t exist or may have been moved.
        </p>
        <Link to="/" className="not-found-home-btn">
          <span>&larr;</span>
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}
