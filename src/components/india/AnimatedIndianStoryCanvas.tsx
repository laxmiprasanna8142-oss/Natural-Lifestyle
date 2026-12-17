import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Clapperboard, MessageCircle } from 'lucide-react';
import type { IndianFact, IndianStoryScene } from '../../types/health';
import { renderIndianStoryArtwork } from './indianSceneArtwork';

interface AnimatedIndianStoryCanvasProps {
  fact: IndianFact;
  scene: IndianStoryScene;
  isPlaying: boolean;
  reducedMotion: boolean;
  showSubtitles: boolean;
}

export const AnimatedIndianStoryCanvas: React.FC<AnimatedIndianStoryCanvasProps> = ({
  fact,
  scene,
  isPlaying,
  reducedMotion,
  showSubtitles,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const ctxRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    if (!containerRef.current || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const q = (sel: string) => containerRef.current?.querySelectorAll(sel) || [];

      if (q('.scene-float').length) {
        gsap.to('.scene-float', {
          y: -7,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: 0.3,
        });
      }
      if (q('.leaf-sway').length) {
        gsap.to('.leaf-sway', {
          rotation: 3.5,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '50% 90%',
        });
      }
      if (q('.char-bob').length) {
        gsap.to('.char-bob', {
          y: -4,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (q('.scene-water').length) {
        gsap.fromTo(
          '.scene-water',
          { y: -4, opacity: 0.35 },
          {
            y: 12,
            opacity: 0.95,
            duration: 1.5,
            repeat: -1,
            stagger: 0.25,
            ease: 'sine.in',
          }
        );
      }
      if (q('.scene-flame').length) {
        gsap.to('.scene-flame', {
          scaleY: 1.12,
          scaleX: 0.94,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '50% 90%',
        });
      }
      if (q('.scene-bubble').length) {
        gsap.to('.scene-bubble', {
          scale: 1.08,
          opacity: 0.95,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          stagger: 0.3,
          transformOrigin: 'center center',
        });
      }
      if (q('.scene-wave').length) {
        gsap.to('.scene-wave', {
          y: -6,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (q('.char-eye').length) {
        gsap.to('.char-eye', {
          scaleY: 0.15,
          duration: 0.14,
          repeat: -1,
          repeatDelay: 3.4,
          yoyo: true,
          transformOrigin: 'center center',
        });
      }
      if (q('.char-mouth').length) {
        gsap.to('.char-mouth', {
          scaleY: 1.45,
          duration: 0.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: 'center center',
        });
      }
      if (q('.char-arm').length) {
        gsap.to('.char-arm', {
          rotation: 4,
          duration: 1.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '10% 20%',
        });
      }
      if (q('.cam-pan').length) {
        gsap.fromTo(
          '.cam-pan',
          { scale: 1.0, xPercent: 0 },
          {
            scale: 1.045,
            xPercent: -0.8,
            duration: Math.max(6, scene.durationSec || 8),
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );
      }
      if (q('.dust-mote').length) {
        gsap.to('.dust-mote', {
          y: -16,
          x: 10,
          opacity: 0.25,
          duration: 4.5,
          repeat: -1,
          yoyo: true,
          stagger: 0.6,
          ease: 'sine.inOut',
        });
      }
    }, containerRef);

    ctxRef.current = ctx;
    return () => {
      ctx.revert();
      ctxRef.current = null;
    };
  }, [scene.id, reducedMotion]);

  useEffect(() => {
    if (!ctxRef.current) return;
    ctxRef.current.data.forEach((item: unknown) => {
      const anim = item as { paused?: (v: boolean) => void };
      if (typeof anim.paused === 'function') {
        anim.paused(!isPlaying || reducedMotion);
      }
    });
  }, [isPlaying, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-[290px] sm:aspect-video w-full flex-col overflow-hidden rounded-3xl border border-emerald-400/30 bg-slate-950 shadow-tv"
    >
      {/* Top Scene Title Ribbon */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-white/15 bg-slate-950/95 px-3 sm:px-4 py-2 text-xs text-emerald-100">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <Clapperboard className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          <span className="font-bold truncate">{scene.heading}</span>
        </div>
        <span className="shrink-0 rounded-full bg-emerald-500/25 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-100">
          {scene.environmentLabel}
        </span>
      </div>

      {/* Main Animated SVG Canvas with Ken-Burns Camera Pan & Documentary Vignette */}
      <div className="relative flex-1 min-h-0 overflow-hidden bg-[#0B1F1A]">
        <div className="cam-pan h-full w-full">
          {renderIndianStoryArtwork(scene, fact)}
        </div>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, transparent 62%, rgba(2, 6, 23, 0.42) 100%)',
          }}
        />

        {/* Character Conversation Bubble if scene has dialogue */}
        {scene.dialogue && scene.dialogue.length > 0 && (
          <div className="absolute bottom-2.5 left-2.5 right-2.5 z-10 flex flex-col gap-1.5">
            {scene.dialogue.map((d) => (
              <div
                key={d.speaker + d.line}
                className="max-w-lg rounded-2xl border border-emerald-200/60 bg-white/95 px-3 py-1.5 text-[11px] sm:text-xs text-slate-900 shadow-lg"
              >
                <span className="inline-flex items-center gap-1 font-extrabold text-emerald-800 mr-1.5">
                  <MessageCircle className="h-3 w-3 shrink-0" /> {d.speaker}:
                </span>
                <span>“{d.line}”</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Optional Subtitles / Caption Bar */}
      {showSubtitles && (
        <div className="relative z-10 border-t border-white/15 bg-slate-950/95 px-3 sm:px-4 py-2 text-center text-[11px] sm:text-sm font-medium text-white leading-snug">
          {scene.narrationText}
        </div>
      )}
    </div>
  );
};
