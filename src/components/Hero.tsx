'use client';

import React, { useEffect, useRef } from 'react';
import { siteContent } from '@/content/siteContent';
import { Preloader } from './Preloader';

interface HeroProps {
  onOpenEnquiry: () => void;
  onMediaReady?: () => void;
}

const HERO_MEDIA_INITIAL_STYLE: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  zIndex: 1,
  overflow: 'hidden',
  backgroundColor: '#070807',
  opacity: 0,
  visibility: 'hidden',
};

const HERO_VIDEO_INITIAL_STYLE: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center center',
  backgroundColor: '#070807',
};

const HERO_FOREGROUND_INITIAL_STYLE: React.CSSProperties = {
  opacity: 0,
  visibility: 'hidden',
  pointerEvents: 'none',
};

export const Hero: React.FC<HeroProps> = ({
  onOpenEnquiry,
  onMediaReady,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const heroTrackRef = useRef<HTMLElement>(null);

  // Preloader/GSAP directly controls these.
  const heroMediaRef = useRef<HTMLDivElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const hero = heroTrackRef.current;

    if (!video || !hero) return;

    if (video.readyState >= 2) {
      onMediaReady?.();
    }

    const mediaQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    if (mediaQuery.matches) {
      video.pause();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (mediaQuery.matches) return;

          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      {
        threshold: 0.01,
      }
    );

    observer.observe(hero);

    const handleVisibilityChange = () => {
      if (mediaQuery.matches) return;

      if (document.visibilityState === 'visible') {
        const rect = hero.getBoundingClientRect();

        if (
          rect.bottom > 0 &&
          rect.top < window.innerHeight
        ) {
          video.play().catch(() => {});
        }
      } else {
        video.pause();
      }
    };

    const handleMotionChange = (
      event: MediaQueryListEvent
    ) => {
      if (event.matches) {
        video.pause();
        return;
      }

      const rect = hero.getBoundingClientRect();

      if (
        rect.bottom > 0 &&
        rect.top < window.innerHeight &&
        document.visibilityState === 'visible'
      ) {
        video.play().catch(() => {});
      }
    };

    document.addEventListener(
      'visibilitychange',
      handleVisibilityChange
    );

    mediaQuery.addEventListener(
      'change',
      handleMotionChange
    );

    return () => {
      observer.disconnect();

      document.removeEventListener(
        'visibilitychange',
        handleVisibilityChange
      );

      mediaQuery.removeEventListener(
        'change',
        handleMotionChange
      );
    };
  }, [onMediaReady]);

  return (
    <section
      ref={heroTrackRef}
      id="home"
      aria-label="Chandra Group Hero"
      className="hero-scroll-track"
    >
      {/* =====================================================
          HERO STAGE
          ===================================================== */}
      <div className="hero-sticky-stage">

        {/* =====================================================
            HERO VIDEO — ALWAYS EXISTS UNDER THE MASK
            ===================================================== */}
        <div
          ref={heroMediaRef}
          className="hero-media"
          aria-hidden="true"
          style={HERO_MEDIA_INITIAL_STYLE}
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onLoadedData={onMediaReady}
            onCanPlay={onMediaReady}
            poster="/media/hero-poster-desktop.webp"
            className="hero-video"
            style={HERO_VIDEO_INITIAL_STYLE}
          >
            <source
              src="/media/hero-bg-desktop.webm"
              type="video/webm"
            />

            <source
              src="/media/hero-bg-desktop.mp4"
              type="video/mp4"
            />

            <source
              src="/media/Chandra Hero section BG.mp4"
              type="video/mp4"
            />
          </video>

          {/* Existing horizontal gradient */}
          <div className="hero-gradient-horizontal" />

          {/* Existing top/bottom vignette */}
          <div className="hero-gradient-vertical" />
        </div>

        {/* =====================================================
            EXISTING HERO CONTENT
            GSAP reveals this directly.
            ===================================================== */}
        <div
          ref={foregroundRef}
          className="hero-foreground"
          style={HERO_FOREGROUND_INITIAL_STYLE}
        >
          {/* LEFT */}
          <div className="hero-left-col">
            {/* Headline */}
            <h1 className="hero-title">
              <span className="hero-title-line">
                {siteContent.hero.titleLine1}
              </span>

              <span className="hero-title-line">
                {siteContent.hero.titleLine2}
              </span>
            </h1>

            {/* Supporting Sentence */}
            <p className="hero-supporting">
              {siteContent.hero.supportingLine}
            </p>

            {/* Descriptor */}
            <p className="hero-descriptor">
              {siteContent.hero.descriptor}
            </p>

            {/* CTA */}
            <button
              onClick={onOpenEnquiry}
              className="btn-primary-gold"
              aria-label="Let's make it happen — Enquire with Chandra Group"
            >
              <span>
                {siteContent.hero.cta}
              </span>
            </button>
          </div>

          {/* RIGHT META */}
          <div className="hero-right-meta">
            {siteContent.hero.verticalMeta.map(
              (item) => (
                <span
                  key={item}
                  style={{
                    fontFamily:
                      'var(--font-mono)',
                    fontSize: '10px',
                    fontWeight: 500,
                    letterSpacing: '0.18em',
                    color:
                      'var(--color-white)',
                    opacity: 0.7,
                    textTransform:
                      'uppercase',
                  }}
                >
                  {item}
                </span>
              )
            )}

            <div
              style={{
                width: '1px',
                height: '32px',
                backgroundColor:
                  'rgba(248,247,243,.3)',
                marginTop: '8px',
              }}
            />
          </div>
        </div>

        {/* =====================================================
            PRELOADER
            ONE-TIME SPLASH OVERLAY INSIDE HERO
            ===================================================== */}
        <Preloader
          heroForegroundRef={foregroundRef}
          heroMediaRef={heroMediaRef}
        />
      </div>

      <style jsx>{`
        /*
         * Hero is now a normal single-viewport section.
         *
         * The preloader is time-driven rather than
         * scroll-driven, so no extended scroll track
         * is required anymore.
         */
        .hero-scroll-track {
          position: relative;
          width: 100%;
          height: 100svh;
          background: #070807;
        }

        /*
         * Preserve the existing Hero stage architecture.
         */
        .hero-sticky-stage {
          position: sticky;
          top: 0;
          width: 100%;
          height: 100svh;
          overflow: hidden;
          background: #070807;
        }

        .hero-media {
          position: absolute;
          inset: 0;
          z-index: 1;
          overflow: hidden;
          background: #070807;
          opacity: 0;
          visibility: hidden;
        }

        .hero-video {
          position: absolute;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center center;
          background: #070807;
        }

        .hero-gradient-horizontal {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;

          background:
            linear-gradient(
              90deg,
              rgba(7, 8, 7, 0.88) 0%,
              rgba(7, 8, 7, 0.65) 35%,
              rgba(7, 8, 7, 0.25) 65%,
              rgba(7, 8, 7, 0.35) 100%
            );
        }

        .hero-gradient-vertical {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;

          background:
            linear-gradient(
              180deg,
              rgba(7, 8, 7, 0.6) 0%,
              transparent 20%,
              transparent 80%,
              rgba(7, 8, 7, 0.95) 100%
            );
        }

        .hero-foreground {
          position: relative;
          z-index: 10;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;

          width: 100%;
          height: 100%;

          padding:
            clamp(92px, 11vh, 128px)
            clamp(56px, 7.5vw, 144px)
            clamp(32px, 6vh, 72px);

          display: grid;
          grid-template-columns:
            minmax(0, 880px) auto;

          justify-content: space-between;
          align-items: center;
          gap: 32px;
        }

        .hero-left-col {
          max-width: min(880px, 100%);
          width: 100%;
          min-width: 0;
        }

        .hero-title {
          margin: 0 0 clamp(16px, 2.5vh, 26px);

          display: flex;
          flex-direction: column;
          gap: 4px;

          font-family:
            var(--font-display-condensed);

          font-size:
            clamp(28px, 7.6vw, 62px);

          font-weight: 700;
          line-height: 0.94;
          letter-spacing: -0.02em;

          text-transform: uppercase;
          color: var(--color-white);
          overflow-wrap: normal;
          word-break: normal;
          hyphens: none;

          user-select: none;
        }

        .hero-title-line {
          display: block;
        }

        .hero-supporting {
          max-width: 560px;
          margin: 0 0 clamp(14px, 2vh, 22px);
          font-family: var(--font-body);
          font-size: clamp(14.5px, 1.3vw, 18px);
          font-weight: 400;
          line-height: 1.5;
          color: rgba(248, 247, 243, 0.9);
        }

        .hero-descriptor {
          font-family: var(--font-body);
          font-size: clamp(10px, 1vw, 12px);
          font-weight: 500;
          letter-spacing: clamp(0.14em, 0.2em, 0.22em);
          line-height: 1.6;
          color: var(--color-white);
          text-transform: uppercase;
          opacity: 0.9;
          margin: 0 0 clamp(24px, 3.6vh, 38px);
        }

        .hero-right-meta {
          display: none;

          flex-direction: column;
          align-items: flex-end;

          text-align: right;

          gap: 8px;
          flex-shrink: 0;
        }

        @media (min-width: 1024px) {
          .hero-title {
            font-size:
              clamp(
                48px,
                min(5.2vw, 9.6vh),
                92px
              );
          }

          .hero-right-meta {
            display: flex;
          }
        }

        @media (max-width: 1023px) {
          .hero-foreground {
            grid-template-columns: 1fr;

            padding-left:
              var(--page-pad-x, 24px);

            padding-right:
              var(--page-pad-x, 24px);
          }
        }

        /*
         * Splash is time-driven on mobile too,
         * so no extended scroll distance is needed.
         */
        @media (max-width: 767px) {
          .hero-scroll-track {
            height: 100svh;
          }
        }

        /*
         * Reduced motion keeps the same single
         * viewport Hero.
         */
        @media (
          prefers-reduced-motion: reduce
        ) {
          .hero-scroll-track {
            height: 100svh;
          }
        }
      `}</style>
    </section>
  );
};
