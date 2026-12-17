import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Lottie } from 'lottie-react';
import { Clapperboard, Sparkles } from 'lucide-react';
import type { AnimationCue, IllustrationKey, Slide, StoryScenePreset } from '../../types/health';
import { MedicalIllustration } from '../illustrations/MedicalIllustration';

interface CinematicStorySceneProps {
  slide: Slide;
  activeCue: AnimationCue | null;
  isPlaying: boolean;
  darkCinema?: boolean;
  reducedMotion?: boolean;
}

export const CinematicStoryScene: React.FC<CinematicStorySceneProps> = ({
  slide,
  activeCue,
  isPlaying,
  darkCinema = false,
  reducedMotion = false,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const ctxRef = useRef<gsap.Context | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [lottieData, setLottieData] = useState<Record<string, unknown> | null>(null);

  const isReducedMotion =
    reducedMotion ||
    (typeof localStorage !== 'undefined' && localStorage.getItem('nl_reduced_motion') === 'true');

  const scene = slide.storyScene;
  const preset: StoryScenePreset = scene?.preset || inferPresetFromIllustration(slide.illustrationKey);

  // Reset media error states on slide change
  useEffect(() => {
    setVideoFailed(false);
    setLottieData(null);

    if (scene?.animationStyle === 'lottie_motion' && scene.lottieUrl) {
      let cancelled = false;
      fetch(scene.lottieUrl)
        .then((r) => (r.ok ? r.json() : null))
        .then((json: Record<string, unknown> | null) => {
          if (!cancelled && json) setLottieData(json);
        })
        .catch(() => undefined);
      return () => {
        cancelled = true;
      };
    }
    return undefined;
  }, [slide.id, scene?.animationStyle, scene?.lottieUrl]);

  // Master GSAP camera motion & character choreography
  useEffect(() => {
    if (!stageRef.current || isReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // 1. Subtle cinematic camera zoom / pan
      if (cameraRef.current) {
        const motion = scene?.cameraMotion || 'zoom_in';
        gsap.killTweensOf(cameraRef.current);
        if (motion === 'zoom_in') {
          gsap.fromTo(
            cameraRef.current,
            { scale: 1, x: 0, y: 0 },
            { scale: 1.06, duration: 14, ease: 'sine.inOut', repeat: -1, yoyo: true }
          );
        } else if (motion === 'zoom_out') {
          gsap.fromTo(
            cameraRef.current,
            { scale: 1.07 },
            { scale: 1, duration: 12, ease: 'sine.inOut', repeat: -1, yoyo: true }
          );
        } else if (motion === 'pan_right') {
          gsap.fromTo(
            cameraRef.current,
            { x: -10, scale: 1.04 },
            { x: 10, scale: 1.04, duration: 12, ease: 'sine.inOut', repeat: -1, yoyo: true }
          );
        } else {
          gsap.fromTo(
            cameraRef.current,
            { y: -4, scale: 1.02 },
            { y: 4, scale: 1.04, duration: 8, ease: 'sine.inOut', repeat: -1, yoyo: true }
          );
        }
      }

      const q = (selector: string) => stageRef.current?.querySelectorAll(selector) || [];

      // 2. Natural character breathing & blinking (only when targets exist in scene)
      if (q('.char-breath').length) {
        gsap.to('.char-breath', {
          scaleY: 1.03,
          y: -2,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: 'center bottom',
        });
      }

      if (q('.char-blink').length) {
        gsap.to('.char-blink', {
          scaleY: 0.12,
          duration: 0.14,
          repeat: -1,
          repeatDelay: 3.8,
          yoyo: true,
          transformOrigin: 'center center',
        });
      }

      if (q('.ambient-float').length) {
        gsap.to('.ambient-float', {
          y: -7,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: 0.4,
        });
      }

      // 3. Scene-specific base motion
      if (preset === 'sleep_clock_struggle' && q('.clock-minute-hand').length) {
        gsap.to('.clock-minute-hand', {
          rotation: 360,
          duration: 8,
          repeat: -1,
          ease: 'none',
          transformOrigin: '100% 100%',
        });
      }

      if (preset === 'sleep_relax_breathing' && q('.breath-ring').length) {
        gsap.to('.breath-ring', {
          scale: 1.28,
          opacity: 0.15,
          duration: 4.5,
          repeat: -1,
          yoyo: true,
          stagger: 0.45,
          ease: 'sine.inOut',
          transformOrigin: 'center center',
        });
      }

      if (preset === 'sleep_brain_recovery' && q('.neural-pulse').length) {
        gsap.to('.neural-pulse', {
          opacity: 1,
          scale: 1.08,
          duration: 1.8,
          repeat: -1,
          yoyo: true,
          stagger: 0.35,
          transformOrigin: 'center center',
        });
      }

      if (q('.pomodoro-sweep').length) {
        gsap.to('.pomodoro-sweep', {
          strokeDashoffset: 0,
          duration: 10,
          repeat: -1,
          ease: 'none',
        });
      }
    }, stageRef);

    ctxRef.current = ctx;
    return () => {
      ctx.revert();
      ctxRef.current = null;
    };
  }, [slide.id, preset, scene?.cameraMotion, isReducedMotion]);

  // Smoothly pause / resume GSAP animations without tearing down scene
  useEffect(() => {
    const animations = (ctxRef.current?.data || []) as Array<{ paused?: (v: boolean) => void }>;
    for (const anim of animations) {
      if (typeof anim?.paused === 'function') {
        anim.paused(!isPlaying);
      }
    }
  }, [isPlaying]);

  // Cue-synchronized GSAP triggers synced to narration timestamps / phrases
  useEffect(() => {
    if (!stageRef.current || !activeCue) return undefined;

    const q = (sel: string) => stageRef.current?.querySelectorAll(sel) || [];
    const ctx = gsap.context(() => {
      const action = activeCue.action;
      if (action === 'put_phone_away' || action === 'lights_off') {
        if (q('.phone-device').length) {
          gsap.to('.phone-device', {
            x: 68,
            y: 36,
            rotation: 18,
            opacity: 0.45,
            duration: 1.2,
            ease: 'power2.out',
          });
        }
        if (q('.blue-screen-glow').length) {
          gsap.to('.blue-screen-glow', { opacity: 0, duration: 1.0 });
        }
        if (q('.bedside-lamp-glow').length) {
          gsap.to('.bedside-lamp-glow', { opacity: 0.15, duration: 1.2 });
        }
      } else if (action === 'clock_sweep' || action === 'sun_rise') {
        if (q('.morning-sunbeam').length) {
          gsap.to('.morning-sunbeam', { opacity: 0.85, scale: 1.1, duration: 1.6, ease: 'power2.out' });
        }
        if (q('.bedroom-night-tint').length) {
          gsap.to('.bedroom-night-tint', { opacity: 0.1, duration: 1.6 });
        }
      } else if (action === 'swap_drink') {
        if (q('.coffee-cup').length) {
          gsap.to('.coffee-cup', { x: -24, opacity: 0.25, duration: 1.0 });
        }
        if (q('.herbal-tea').length) {
          gsap.to('.herbal-tea', { scale: 1.12, opacity: 1, duration: 1.0, ease: 'back.out(1.6)' });
        }
      } else if (action === 'deep_breath') {
        if (q('.tense-shoulders').length) {
          gsap.to('.tense-shoulders', { y: 6, duration: 1.4, ease: 'sine.out' });
        }
      } else if (action === 'camera_zoom_in' && cameraRef.current) {
        gsap.to(cameraRef.current, { scale: 1.1, duration: 1.8, ease: 'power2.out' });
      }
    }, stageRef);

    return () => ctx.revert();
  }, [activeCue]);

  // 1. Uploaded Video Loop Mode
  if (scene?.animationStyle === 'video_loop' && scene.videoUrl && !videoFailed) {
    return (
      <div
        ref={stageRef}
        className="relative h-full w-full overflow-hidden rounded-3xl border border-cyan-200/30 bg-slate-950 shadow-card"
      >
        <video
          src={scene.videoUrl}
          autoPlay
          loop
          muted
          playsInline
          onError={() => setVideoFailed(true)}
          className="h-full w-full object-cover"
        />
        <SceneBadge title={scene.sceneTitle} cueLabel={activeCue?.label} dark />
      </div>
    );
  }

  // 2. Lottie Motion Graphics Mode
  if (scene?.animationStyle === 'lottie_motion' && lottieData) {
    return (
      <div
        ref={stageRef}
        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-medical-100 bg-gradient-to-br from-medical-50 via-white to-tealcare-50 p-4 shadow-card"
      >
        <Lottie src={lottieData} autoplay={isPlaying} loop className="h-full w-full" />
        <SceneBadge title={scene.sceneTitle} cueLabel={activeCue?.label} dark={darkCinema} />
      </div>
    );
  }

  // 3. Custom Uploaded Image + Character Overlay Mode
  if (slide.imageUrl && !scene?.preset) {
    return (
      <div ref={stageRef} className="relative h-full w-full overflow-hidden rounded-3xl shadow-card">
        <div ref={cameraRef} className="h-full w-full">
          <MedicalIllustration
            type={slide.illustrationKey || 'lifestyle'}
            imageUrl={slide.imageUrl}
            alt={slide.title}
          />
        </div>
        {scene && <SceneBadge title={scene.sceneTitle} cueLabel={activeCue?.label} dark={darkCinema} />}
      </div>
    );
  }

  // 4. Built-In GSAP Choreographed Story Scenes
  return (
    <div
      ref={stageRef}
      className={`relative h-full w-full overflow-hidden rounded-3xl border shadow-card flex flex-col ${
        darkCinema
          ? 'border-cyan-400/30 bg-[#071D30]'
          : 'border-medical-100 bg-gradient-to-br from-slate-900 via-[#0E314A] to-[#0D4A4C]'
      }`}
    >
      <div className="relative flex-1 min-h-0 overflow-hidden">
        {/* Optional custom background image behind story characters */}
        {scene?.backgroundImageUrl && (
          <img
            src={scene.backgroundImageUrl}
            alt={scene.environment || slide.title}
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
        )}

        <div ref={cameraRef} className="relative h-full w-full flex items-center justify-center">
          {scene?.characterImageUrl ? (
            <img
              src={scene.characterImageUrl}
              alt={scene.sceneTitle}
              className="char-breath max-h-[85%] max-w-[85%] object-contain drop-shadow-2xl"
            />
          ) : (
            renderChoreographedScene(preset, slide.illustrationKey)
          )}
        </div>
      </div>

      <SceneBadge
        title={scene?.sceneTitle || slide.title}
        cueLabel={activeCue?.label}
        environment={scene?.environment}
        dark
        inlineFooter
      />
    </div>
  );
};

const SceneBadge: React.FC<{
  title?: string;
  cueLabel?: string;
  environment?: string;
  dark?: boolean;
  inlineFooter?: boolean;
}> = ({ title, cueLabel, environment, dark, inlineFooter }) => (
  <div
    className={
      inlineFooter
        ? 'shrink-0 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-slate-950/75 px-3 py-1.5 backdrop-blur-md'
        : 'pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2'
    }
  >
    <div
      className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-[11px] font-semibold ${
        dark ? 'text-cyan-100' : 'text-slate-800'
      }`}
    >
      <Clapperboard className="h-3.5 w-3.5 text-teal-400 shrink-0" />
      <span className="truncate max-w-[240px]">{title || environment || 'Animated Scene'}</span>
    </div>

    {cueLabel && (
      <div className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-950/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-200 backdrop-blur-md">
        <Sparkles className="h-3 w-3 text-emerald-300" />
        <span>Cue: {cueLabel}</span>
      </div>
    )}
  </div>
);

function inferPresetFromIllustration(key?: IllustrationKey): StoryScenePreset {
  switch (key) {
    case 'sleep':
      return 'sleep_late_phone';
    case 'schedule':
      return 'sleep_clock_struggle';
    case 'caffeine':
      return 'sleep_caffeine_meal';
    case 'screen':
      return 'sleep_phone_lights_off';
    case 'relaxation':
      return 'sleep_relax_breathing';
    case 'environment':
      return 'sleep_peaceful_bedroom';
    case 'vitality':
      return 'sleep_brain_recovery';
    case 'liver':
      return 'liver_it_office';
    case 'nutrition':
    case 'hydration':
      return 'nutrition_balanced_plate';
    case 'eye':
    case 'workplace':
      return 'eye_20_20_20';
    case 'exercise':
      return 'fitness_movement';
    case 'hygiene':
    case 'preventive':
      return 'hygiene_routine';
    case 'pomodoro':
      return 'study_pomodoro_timer';
    case 'focus':
      return 'study_focus_mode';
    case 'exam':
      return 'study_exam_schedule';
    case 'memory':
    case 'study':
      return 'study_memory_map';
    default:
      return 'generic_wellness';
  }
}

function renderChoreographedScene(
  preset: StoryScenePreset,
  fallbackIllustration?: IllustrationKey
): React.ReactNode {
  switch (preset) {
    case 'sleep_woman_laptop':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="lateDeskSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#07182B" />
              <stop offset="100%" stopColor="#0E344D" />
            </linearGradient>
            <radialGradient id="laptopGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="480" height="340" fill="url(#lateDeskSky)" />
          {/* Night window & clock */}
          <rect x="38" y="34" width="120" height="126" rx="12" fill="#0B2742" stroke="#38BDF8" strokeOpacity="0.3" strokeWidth="2.5" />
          <circle cx="78" cy="76" r="16" fill="#E0F2FE" opacity="0.88" />
          <circle cx="85" cy="71" r="14" fill="#0B2742" />
          <circle cx="385" cy="74" r="32" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <line x1="385" y1="74" x2="385" y2="54" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="385" y1="74" x2="404" y2="82" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />
          {/* Desk */}
          <rect x="52" y="226" width="376" height="20" rx="8" fill="#164E63" />
          {/* Young woman sitting at laptop late at night */}
          <g className="char-breath">
            <path d="M126 142 C126 100 198 100 198 142 L206 208 H118 Z" fill="#1E293B" />
            <circle cx="162" cy="128" r="28" fill="#F4C5A3" />
            <path d="M134 126 C134 94 190 94 190 126 C174 112 150 112 134 126 Z" fill="#1E293B" />
            <ellipse cx="154" cy="128" rx="2.8" ry="3" fill="#0F172A" className="char-blink" />
            <ellipse cx="172" cy="128" rx="2.8" ry="3" fill="#0F172A" className="char-blink" />
            <path d="M154 140 Q163 139 170 141" fill="none" stroke="#9A5B40" strokeWidth="2" strokeLinecap="round" />
            <path d="M124 166 C124 154 200 154 200 166 L208 226 H116 Z" fill="#0D9488" />
            <path d="M192 186 L246 214" stroke="#F4C5A3" strokeWidth="12" strokeLinecap="round" />
          </g>
          {/* Glowing Laptop */}
          <circle cx="290" cy="184" r="70" fill="url(#laptopGlow)" className="blue-screen-glow" />
          <path d="M242 224 H348 L360 152 H260 Z" fill="#0F172A" stroke="#7DD3FC" strokeWidth="3" />
          <path d="M250 220 H342 L352 158 H264 Z" fill="#38BDF8" fillOpacity="0.82" />
          <rect x="230" y="222" width="132" height="8" rx="4" fill="#64748B" />
          <text x="130" y="294" fill="#BAE6FD" fontSize="12" fontWeight="bold">11:45 PM • LATE SCREEN EXPOSURE</text>
        </svg>
      );

    case 'sleep_late_phone':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#07192D" />
              <stop offset="100%" stopColor="#0D364D" />
            </linearGradient>
            <radialGradient id="phoneGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="skinTone" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5C9A8" />
              <stop offset="100%" stopColor="#E3A982" />
            </linearGradient>
          </defs>
          <rect width="480" height="340" fill="url(#nightSky)" />
          {/* Moonlit Bedroom Window */}
          <rect x="42" y="34" width="136" height="148" rx="14" fill="#0B2742" stroke="#38BDF8" strokeOpacity="0.3" strokeWidth="3" />
          <circle cx="92" cy="78" r="20" fill="#E0F2FE" opacity="0.9" />
          <circle cx="100" cy="72" r="18" fill="#0B2742" />
          <circle cx="145" cy="64" r="2.2" fill="#BAE6FD" className="ambient-float" />
          <circle cx="70" cy="132" r="1.8" fill="#67E8F9" className="ambient-float" />
          <line x1="110" y1="34" x2="110" y2="182" stroke="#1E4B6E" strokeWidth="3" />
          <line x1="42" y1="108" x2="178" y2="108" stroke="#1E4B6E" strokeWidth="3" />

          {/* Bed & Pillows */}
          <rect x="130" y="220" width="300" height="86" rx="18" fill="#164E63" />
          <rect x="148" y="196" width="84" height="34" rx="14" fill="#E0F2FE" />
          <path d="M130 245 Q280 226 430 245 V306 H130 Z" fill="#0F766E" />

          {/* Human Character Sitting Up Awake */}
          <g className="char-breath">
            {/* Torso */}
            <path d="M174 228 C174 176 202 158 228 164 C252 170 258 202 254 232 Z" fill="#38BDF8" />
            {/* Neck & Head */}
            <rect x="202" y="138" width="16" height="24" rx="8" fill="url(#skinTone)" />
            <circle cx="212" cy="116" r="30" fill="url(#skinTone)" />
            {/* Hair */}
            <path d="M180 114 C180 86 212 76 238 92 C248 98 246 118 238 124 C232 104 202 100 184 118 Z" fill="#1E293B" />
            {/* Tired Eyes */}
            <ellipse cx="204" cy="116" rx="3.2" ry="3.4" fill="#0F172A" className="char-blink" />
            <ellipse cx="224" cy="116" rx="3.2" ry="3.4" fill="#0F172A" className="char-blink" />
            <path d="M204 130 Q214 128 222 131" fill="none" stroke="#9A5B40" strokeWidth="2.2" strokeLinecap="round" />
            {/* Arm holding phone */}
            <path d="M236 184 L286 172" stroke="url(#skinTone)" strokeWidth="14" strokeLinecap="round" />
          </g>

          {/* Glowing Smartphone */}
          <circle cx="294" cy="156" r="56" fill="url(#phoneGlow)" className="blue-screen-glow" />
          <g className="phone-device">
            <rect x="284" y="134" width="22" height="38" rx="5" fill="#0F172A" stroke="#7DD3FC" strokeWidth="2" />
            <rect x="287" y="139" width="16" height="27" rx="2" fill="#38BDF8" />
          </g>

          {/* Circadian Melatonin Overlay */}
          <g transform="translate(340, 48)" className="ambient-float">
            <rect width="112" height="62" rx="14" fill="#0F172A" fillOpacity="0.65" stroke="#22D3EE" strokeOpacity="0.4" />
            <text x="14" y="24" fill="#67E8F9" fontSize="10" fontWeight="bold">MELATONIN</text>
            <path d="M14 46 Q38 30 56 44 T98 34" fill="none" stroke="#2DD4BF" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'sleep_clock_struggle':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#0A2842" />
          {/* Sunrise overlay controlled by GSAP cue */}
          <rect width="480" height="340" fill="#0EA5E9" opacity="0.18" className="morning-sunbeam" />
          <circle cx="385" cy="75" r="46" fill="#FDE68A" opacity="0.25" className="morning-sunbeam" />

          {/* Large Wall Clock */}
          <g transform="translate(240, 128)">
            <circle cx="0" cy="0" r="76" fill="#FFFFFF" stroke="#0284C7" strokeWidth="6" />
            <circle cx="0" cy="0" r="64" fill="#F0F9FF" />
            <line x1="0" y1="0" x2="0" y2="-36" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
            <line
              x1="0"
              y1="0"
              x2="34"
              y2="-14"
              stroke="#0D9488"
              strokeWidth="4"
              strokeLinecap="round"
              className="clock-minute-hand"
            />
            <circle cx="0" cy="0" r="6" fill="#0284C7" />
          </g>

          {/* Consistent Routine Character Stretching Morning */}
          <g transform="translate(88, 175)" className="char-breath">
            <circle cx="48" cy="24" r="24" fill="#F2B892" />
            <path d="M24 22 C24 0 72 0 72 22 C60 14 36 14 24 22 Z" fill="#1E293B" />
            <ellipse cx="40" cy="24" rx="2.5" ry="2.8" fill="#0F172A" className="char-blink" />
            <ellipse cx="56" cy="24" rx="2.5" ry="2.8" fill="#0F172A" className="char-blink" />
            <path d="M40 34 Q48 40 56 34" fill="none" stroke="#9A5B40" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M20 56 C20 46 76 46 76 56 L84 128 H12 Z" fill="#14B8A6" />
            <path d="M22 66 L-10 38 M74 66 L106 38" stroke="#F2B892" strokeWidth="12" strokeLinecap="round" />
          </g>

          {/* Consistent 7:00 AM Anchor Pill */}
          <rect x="290" y="242" width="150" height="44" rx="14" fill="#FFFFFF" fillOpacity="0.14" stroke="#5EEAD4" />
          <text x="310" y="269" fill="#CCFBF1" fontSize="13" fontWeight="bold">DAILY RHYTHM LOCKED</text>
        </svg>
      );

    case 'sleep_caffeine_meal':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#092338" />
          {/* Dining Table */}
          <rect x="44" y="232" width="392" height="22" rx="10" fill="#1E4B6E" />
          {/* Coffee Cup (fades on cue) */}
          <g transform="translate(110, 174)" className="coffee-cup">
            <rect x="0" y="14" width="52" height="44" rx="10" fill="#64748B" />
            <path d="M52 22 H62 C68 22 68 42 62 42 H52" fill="none" stroke="#64748B" strokeWidth="5" />
            <line x1="-6" y1="8" x2="64" y2="62" stroke="#FB7185" strokeWidth="5" strokeLinecap="round" />
          </g>
          {/* Warm Herbal Tea Mug (highlights on cue) */}
          <g transform="translate(216, 168)" className="herbal-tea">
            <rect x="0" y="16" width="58" height="48" rx="12" fill="#14B8A6" />
            <path d="M58 24 H70 C78 24 78 46 70 46 H58" fill="none" stroke="#14B8A6" strokeWidth="6" />
            <path d="M20 6 Q26 -6 20 -16 M38 6 Q44 -6 38 -16" fill="none" stroke="#99F6E4" strokeWidth="3" strokeLinecap="round" className="ambient-float" />
          </g>
          {/* Adenosine Brain Receptor Illustration */}
          <g transform="translate(328, 72)" className="ambient-float">
            <circle cx="52" cy="52" r="52" fill="#0F766E" fillOpacity="0.45" stroke="#5EEAD4" strokeWidth="2.5" />
            <path d="M30 56 C30 34 74 34 74 56 C74 74 58 80 52 80 C46 80 30 74 30 56 Z" fill="#67E8F9" fillOpacity="0.85" />
            <text x="16" y="120" fill="#CCFBF1" fontSize="11" fontWeight="bold">ADENOSINE FLOW</text>
          </g>
        </svg>
      );

    case 'sleep_phone_lights_off':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#07192D" />
          {/* Nightstand & Bedside Lamp */}
          <rect x="315" y="198" width="96" height="90" rx="12" fill="#164E63" />
          <circle cx="363" cy="136" r="56" fill="#FDE68A" opacity="0.55" className="bedside-lamp-glow" />
          <path d="M338 148 L350 112 H376 L388 148 Z" fill="#FDE68A" />
          <rect x="359" y="148" width="8" height="50" fill="#94A3B8" />

          {/* Character putting phone down */}
          <g className="char-breath">
            <circle cx="152" cy="130" r="32" fill="#F2B892" />
            <path d="M120 124 C120 92 184 92 184 124 C168 110 136 110 120 124 Z" fill="#1E293B" />
            <ellipse cx="142" cy="130" rx="3" ry="3" fill="#0F172A" className="char-blink" />
            <ellipse cx="162" cy="130" rx="3" ry="3" fill="#0F172A" className="char-blink" />
            <path d="M142 144 Q152 150 162 144" fill="none" stroke="#9A5B40" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M110 172 C110 156 194 156 194 172 L204 282 H100 Z" fill="#0284C7" />
          </g>

          {/* Phone moving to nightstand on cue */}
          <g className="phone-device">
            <rect x="220" y="164" width="26" height="44" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" />
            <rect x="224" y="170" width="18" height="30" rx="2" fill="#38BDF8" className="blue-screen-glow" />
          </g>
        </svg>
      );

    case 'sleep_relax_breathing':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#08243A" />
          {/* Expanding 4-6 Breathing Rings */}
          <circle cx="240" cy="180" r="110" fill="#14B8A6" fillOpacity="0.16" className="breath-ring" />
          <circle cx="240" cy="180" r="78" fill="#2DD4BF" fillOpacity="0.22" className="breath-ring" />
          <circle cx="240" cy="180" r="46" fill="#5EEAD4" fillOpacity="0.28" className="breath-ring" />

          {/* Seated Calm Character */}
          <g className="char-breath">
            <circle cx="240" cy="112" r="28" fill="#F2B892" />
            <path d="M212 108 C212 80 268 80 268 108 C254 96 226 96 212 108 Z" fill="#1E293B" />
            {/* Peaceful closed curved eyes */}
            <path d="M226 112 Q231 116 236 112" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M244 112 Q249 116 254 112" fill="none" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M232 124 Q240 130 248 124" fill="none" stroke="#9A5B40" strokeWidth="2.2" strokeLinecap="round" />
            <g className="tense-shoulders">
              <path d="M190 156 C190 142 290 142 290 156 L300 258 H180 Z" fill="#0D9488" />
            </g>
          </g>
          <text x="155" y="295" fill="#99F6E4" fontSize="13" fontWeight="bold">INHALE 4s  •  EXHALE 6s</text>
        </svg>
      );

    case 'sleep_peaceful_bedroom':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#071B2E" />
          <path d="M40 30 H145 V220 H40 Z" fill="#0F3554" />
          <path d="M40 30 Q72 120 40 220 Z" fill="#14B8A6" opacity="0.35" className="ambient-float" />
          {/* Cozy Bed & Sleeping Person */}
          <rect x="86" y="206" width="330" height="90" rx="20" fill="#155E75" />
          <rect x="104" y="182" width="90" height="34" rx="16" fill="#E0F2FE" />
          <circle cx="146" cy="186" r="24" fill="#F2B892" />
          <path d="M134 186 Q140 190 146 186" fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M174 196 Q296 176 410 206 V296 H174 Z" fill="#0D9488" className="char-breath" />
          {/* Cool Dark Quiet Badge */}
          <rect x="266" y="44" width="174" height="52" rx="14" fill="#0F172A" fillOpacity="0.7" stroke="#5EEAD4" />
          <text x="284" y="75" fill="#CCFBF1" fontSize="13" fontWeight="bold">COOL • DARK • QUIET</text>
        </svg>
      );

    case 'sleep_brain_recovery':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#061728" />
          <circle cx="240" cy="166" r="118" fill="#0D9488" fillOpacity="0.16" className="neural-pulse" />
          <circle cx="240" cy="166" r="88" fill="#0284C7" fillOpacity="0.22" className="neural-pulse" />
          {/* Stylized Brain & Neural Waves */}
          <path
            d="M170 166 C170 116 212 92 240 100 C268 92 310 116 310 166 C310 212 276 232 240 226 C204 232 170 212 170 166 Z"
            fill="#38BDF8"
            fillOpacity="0.3"
            stroke="#67E8F9"
            strokeWidth="4"
          />
          <path d="M196 154 Q218 134 240 154 T284 154" fill="none" stroke="#5EEAD4" strokeWidth="4" strokeLinecap="round" className="neural-pulse" />
          <path d="M192 184 Q218 164 240 184 T288 184" fill="none" stroke="#A7F3D0" strokeWidth="3.5" strokeLinecap="round" className="neural-pulse" />
          <text x="148" y="302" fill="#BAE6FD" fontSize="13" fontWeight="bold">DEEP SLEEP NEURAL RESTORATION</text>
        </svg>
      );

    case 'sleep_wake_refreshed':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="morningGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0369A1" />
              <stop offset="60%" stopColor="#0D9488" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
          <rect width="480" height="340" fill="url(#morningGrad)" />
          <circle cx="380" cy="82" r="58" fill="#FEF08A" opacity="0.45" className="ambient-float" />
          <circle cx="380" cy="82" r="34" fill="#FDE047" />
          {/* Refreshed Character */}
          <g transform="translate(150, 108)" className="char-breath">
            <circle cx="90" cy="48" r="34" fill="#F2B892" />
            <path d="M56 44 C56 12 124 12 124 44 C108 30 72 30 56 44 Z" fill="#1E293B" />
            <ellipse cx="78" cy="48" rx="3.2" ry="3.4" fill="#0F172A" className="char-blink" />
            <ellipse cx="102" cy="48" rx="3.2" ry="3.4" fill="#0F172A" className="char-blink" />
            <path d="M76 62 Q90 74 104 62" fill="none" stroke="#9A5B40" strokeWidth="3" strokeLinecap="round" />
            <path d="M48 92 C48 76 132 76 132 92 L144 206 H36 Z" fill="#FFFFFF" fillOpacity="0.92" />
          </g>
          <text x="148" y="310" fill="#ECFDF5" fontSize="14" fontWeight="bold">RESTORED • FOCUSED • ENERGIZED</text>
        </svg>
      );

    case 'stomach_discomfort':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#0A253B" />
          <rect x="60" y="236" width="360" height="20" rx="8" fill="#1E4B6E" />
          <g transform="translate(140, 86)" className="char-breath">
            <circle cx="100" cy="36" r="30" fill="#F2B892" />
            <path d="M60 76 C60 64 140 64 140 76 L148 158 H52 Z" fill="#0284C7" />
            <circle cx="100" cy="128" r="24" fill="#FB7185" fillOpacity="0.3" className="neural-pulse" />
          </g>
          <text x="135" y="295" fill="#BAE6FD" fontSize="12" fontWeight="bold">GENTLE SELF-CARE & CLINICAL AWARENESS</text>
        </svg>
      );

    case 'sleep_posture_ranking':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#082136" />
          {/* Neutral Spinal Alignment Diagram */}
          <rect x="38" y="42" width="404" height="122" rx="18" fill="#0F3554" stroke="#5EEAD4" strokeOpacity="0.4" />
          <text x="58" y="70" fill="#5EEAD4" fontSize="12" fontWeight="bold">NEUTRAL SPINE SUPPORT (SIDE & BACK)</text>
          <path d="M68 124 Q168 114 268 124 T404 120" fill="none" stroke="#10B981" strokeWidth="6" strokeLinecap="round" className="ambient-float" />
          <circle cx="96" cy="110" r="18" fill="#F4C5A3" />
          <rect x="64" y="132" width="66" height="16" rx="8" fill="#E0F2FE" />
          <circle cx="290" cy="124" r="12" fill="#E0F2FE" opacity="0.85" />

          {/* Prone / Strained Curve Comparison */}
          <rect x="38" y="182" width="404" height="114" rx="18" fill="#1E293B" stroke="#FB7185" strokeOpacity="0.45" />
          <text x="58" y="210" fill="#FDA4AF" fontSize="12" fontWeight="bold">TWISTED NECK & LOWER BACK ARCH (STOMACH)</text>
          <path d="M68 252 Q168 230 268 264 T404 244" fill="none" stroke="#FB7185" strokeWidth="5" strokeDasharray="8 6" strokeLinecap="round" />
          <circle cx="96" cy="242" r="16" fill="#F4C5A3" />
        </svg>
      );

    case 'medical_doctor_guidance':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#082438" />
          <rect x="44" y="34" width="392" height="272" rx="22" fill="#0E344D" stroke="#38BDF8" strokeOpacity="0.25" />
          {/* Clinician Character */}
          <g transform="translate(150, 56)" className="char-breath">
            <circle cx="90" cy="48" r="30" fill="#F2B892" />
            <path d="M60 44 C60 14 120 14 120 44 C104 32 76 32 60 44 Z" fill="#1E293B" />
            <ellipse cx="80" cy="48" rx="2.8" ry="3" fill="#0F172A" className="char-blink" />
            <ellipse cx="100" cy="48" rx="2.8" ry="3" fill="#0F172A" className="char-blink" />
            <path d="M80 60 Q90 67 100 60" fill="none" stroke="#9A5B40" strokeWidth="2.4" strokeLinecap="round" />
            {/* White Medical Coat */}
            <path d="M44 92 C44 76 136 76 136 92 L146 218 H34 Z" fill="#FFFFFF" />
            <path d="M76 82 L90 120 L104 82" fill="#0284C7" />
            {/* Stethoscope */}
            <path d="M68 92 C68 134 112 134 112 92" fill="none" stroke="#0D9488" strokeWidth="4" strokeLinecap="round" />
            <circle cx="90" cy="144" r="7" fill="#0D9488" />
          </g>
          <text x="118" y="294" fill="#CCFBF1" fontSize="12" fontWeight="bold">CLINICAL EVALUATION & PREVENTIVE CARE</text>
        </svg>
      );

    case 'liver_it_office':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#072236" />
          {/* IT Professional at Desk */}
          <rect x="40" y="220" width="230" height="16" rx="8" fill="#1E4B6E" />
          <g transform="translate(46, 102)" className="char-breath">
            <circle cx="48" cy="28" r="24" fill="#F2B892" />
            <path d="M24 24 C24 2 72 2 72 24 C60 16 36 16 24 24 Z" fill="#1E293B" />
            <ellipse cx="42" cy="28" rx="2.5" ry="2.5" fill="#0F172A" className="char-blink" />
            <ellipse cx="56" cy="28" rx="2.5" ry="2.5" fill="#0F172A" className="char-blink" />
            <path d="M18 60 C18 48 78 48 78 60 L82 118 H14 Z" fill="#0284C7" />
          </g>
          <rect x="148" y="148" width="94" height="66" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="3" />
          {/* Healthy vs Fatty Liver Educational Cutaway */}
          <g transform="translate(288, 56)" className="ambient-float">
            <rect width="160" height="218" rx="18" fill="#0F172A" fillOpacity="0.72" stroke="#5EEAD4" strokeOpacity="0.4" />
            <text x="18" y="26" fill="#5EEAD4" fontSize="10" fontWeight="bold">HEALTHY LIVER</text>
            <path d="M26 64 C26 42 56 36 90 40 C112 42 120 52 116 64 C110 82 84 80 72 92 C58 104 32 102 26 90 Z" fill="#0D9488" />
            <text x="18" y="132" fill="#FDE68A" fontSize="10" fontWeight="bold">FATTY LIVER (STEATOSIS)</text>
            <path d="M26 168 C26 146 56 140 90 144 C112 146 120 156 116 168 C110 186 84 184 72 196 C58 208 32 206 26 194 Z" fill="#D97706" fillOpacity="0.85" />
            <circle cx="54" cy="166" r="5" fill="#FDE047" />
            <circle cx="80" cy="160" r="6" fill="#FDE047" />
            <circle cx="66" cy="180" r="4.5" fill="#FDE047" />
          </g>
          <text x="86" y="306" fill="#99F6E4" fontSize="12" fontWeight="bold">MOVEMENT & BALANCED NUTRITION SUPPORT LIVER HEALTH</text>
        </svg>
      );

    case 'study_pomodoro_timer':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="pomoBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0F2D24" />
              <stop offset="100%" stopColor="#1B4332" />
            </linearGradient>
          </defs>
          <rect width="480" height="340" fill="url(#pomoBg)" />
          <circle cx="240" cy="156" r="96" fill="#133A2E" stroke="#34D399" strokeOpacity="0.22" strokeWidth="10" />
          <circle
            cx="240"
            cy="156"
            r="96"
            fill="none"
            stroke="#6EE7B7"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="603"
            strokeDashoffset="220"
            className="pomodoro-sweep"
            transform="rotate(-90 240 156)"
          />
          <text x="240" y="152" textAnchor="middle" fill="#ECFDF5" fontSize="36" fontWeight="bold">
            25:00
          </text>
          <text x="240" y="180" textAnchor="middle" fill="#A7F3D0" fontSize="12" fontWeight="bold">
            DEEP FOCUS BLOCK
          </text>
          <g className="ambient-float">
            <rect x="64" y="256" width="154" height="34" rx="12" fill="#064E3B" stroke="#34D399" strokeOpacity="0.4" />
            <text x="141" y="277" textAnchor="middle" fill="#D1FAE5" fontSize="11" fontWeight="bold">
              ✓ 1 CLEAR TASK
            </text>
            <rect x="262" y="256" width="154" height="34" rx="12" fill="#064E3B" stroke="#34D399" strokeOpacity="0.4" />
            <text x="339" y="277" textAnchor="middle" fill="#D1FAE5" fontSize="11" fontWeight="bold">
              5-MIN SCREEN REST
            </text>
          </g>
        </svg>
      );

    case 'study_focus_mode':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#102821" />
          <circle cx="240" cy="148" r="108" fill="#10B981" fillOpacity="0.1" className="breath-ring" />
          <circle cx="240" cy="148" r="72" fill="#34D399" fillOpacity="0.15" className="ambient-float" />
          <rect x="130" y="88" width="220" height="148" rx="16" fill="#FAF8F2" stroke="#A7F3D0" strokeWidth="3" />
          <line x1="158" y1="122" x2="318" y2="122" stroke="#1E3A2F" strokeWidth="4" strokeLinecap="round" />
          <line x1="158" y1="146" x2="292" y2="146" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <line x1="158" y1="168" x2="306" y2="168" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          <line x1="158" y1="190" x2="262" y2="190" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
          <text x="240" y="294" textAnchor="middle" fill="#D1FAE5" fontSize="12" fontWeight="bold">
            QUIET WORKSPACE • ZERO MULTITASKING
          </text>
        </svg>
      );

    case 'study_exam_schedule':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#0F2722" />
          <g className="ambient-float">
            <rect x="48" y="48" width="384" height="220" rx="20" fill="#16362E" stroke="#6EE7B7" strokeOpacity="0.35" />
            <text x="72" y="82" fill="#A7F3D0" fontSize="12" fontWeight="bold">
              WEEKLY TIME-BLOCKING & SPACED REVIEW
            </text>
            <rect x="72" y="102" width="104" height="58" rx="10" fill="#065F46" />
            <text x="86" y="128" fill="#ECFDF5" fontSize="11" fontWeight="bold">DAY 1</text>
            <text x="86" y="146" fill="#A7F3D0" fontSize="10">Learn Core</text>
            <rect x="188" y="102" width="104" height="58" rx="10" fill="#047857" />
            <text x="202" y="128" fill="#ECFDF5" fontSize="11" fontWeight="bold">DAY 3</text>
            <text x="202" y="146" fill="#D1FAE5" fontSize="10">Active Recall</text>
            <rect x="304" y="102" width="104" height="58" rx="10" fill="#10B981" />
            <text x="318" y="128" fill="#06281E" fontSize="11" fontWeight="bold">DAY 7</text>
            <text x="318" y="146" fill="#06281E" fontSize="10">Practice Test</text>
            <rect x="72" y="176" width="336" height="66" rx="12" fill="#0D221D" />
            <text x="90" y="204" fill="#FDE68A" fontSize="11" fontWeight="bold">
              ✓ 20% SCHEDULE BUFFER + FULL 8h SLEEP PROTECTED
            </text>
            <text x="90" y="224" fill="#94A3B8" fontSize="10">Steady daily revision beats last-minute cramming</text>
          </g>
        </svg>
      );

    case 'study_memory_map':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#0C232A" />
          <g stroke="#34D399" strokeWidth="2.5" strokeOpacity="0.6">
            <line x1="240" y1="158" x2="112" y2="88" />
            <line x1="240" y1="158" x2="368" y2="88" />
            <line x1="240" y1="158" x2="112" y2="232" />
            <line x1="240" y1="158" x2="368" y2="232" />
          </g>
          <g className="neural-pulse">
            <circle cx="112" cy="88" r="34" fill="#065F46" stroke="#6EE7B7" strokeWidth="2" />
            <text x="112" y="92" textAnchor="middle" fill="#ECFDF5" fontSize="11" fontWeight="bold">RECALL</text>
            <circle cx="368" cy="88" r="34" fill="#065F46" stroke="#6EE7B7" strokeWidth="2" />
            <text x="368" y="92" textAnchor="middle" fill="#ECFDF5" fontSize="11" fontWeight="bold">CHUNK</text>
            <circle cx="112" cy="232" r="34" fill="#065F46" stroke="#6EE7B7" strokeWidth="2" />
            <text x="112" y="236" textAnchor="middle" fill="#ECFDF5" fontSize="11" fontWeight="bold">TEACH</text>
            <circle cx="368" cy="232" r="34" fill="#065F46" stroke="#6EE7B7" strokeWidth="2" />
            <text x="368" y="236" textAnchor="middle" fill="#ECFDF5" fontSize="11" fontWeight="bold">SLEEP</text>
          </g>
          <circle cx="240" cy="158" r="46" fill="#10B981" className="ambient-float" />
          <text x="240" y="155" textAnchor="middle" fill="#06281E" fontSize="12" fontWeight="bold">LONG-TERM</text>
          <text x="240" y="172" textAnchor="middle" fill="#06281E" fontSize="12" fontWeight="bold">MEMORY</text>
        </svg>
      );

    case 'nutrition_balanced_plate':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#102C24" />
          <g className="ambient-float">
            <circle cx="240" cy="156" r="102" fill="#FAF8F2" stroke="#A7F3D0" strokeWidth="8" />
            <path d="M240 62 A94 94 0 0 0 240 250 Z" fill="#10B981" fillOpacity="0.82" />
            <path d="M244 62 A94 94 0 0 1 334 154 H244 Z" fill="#F59E0B" fillOpacity="0.82" />
            <path d="M244 158 H334 A94 94 0 0 1 244 250 Z" fill="#0EA5E9" fillOpacity="0.82" />
            <text x="182" y="160" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold">50% PRODUCE</text>
            <text x="288" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">GRAINS</text>
            <text x="288" y="200" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">PROTEIN</text>
          </g>
          <text x="240" y="302" textAnchor="middle" fill="#D1FAE5" fontSize="12" fontWeight="bold">
            WHOLE FOODS • STEADY HYDRATION • BALANCED PORTIONS
          </text>
        </svg>
      );

    case 'eye_20_20_20':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#0A2734" />
          <g transform="translate(86, 86)" className="ambient-float">
            <path
              d="M24 72 C74 14 234 14 284 72 C234 130 74 130 24 72 Z"
              fill="#E0F2FE"
              stroke="#5EEAD4"
              strokeWidth="4"
            />
            <circle cx="154" cy="72" r="34" fill="#0F766E" />
            <circle cx="154" cy="72" r="15" fill="#0F172A" />
            <circle cx="164" cy="62" r="6" fill="#FFFFFF" />
          </g>
          <text x="240" y="256" textAnchor="middle" fill="#5EEAD4" fontSize="22" fontWeight="bold">
            20 • 20 • 20 RULE
          </text>
          <text x="240" y="286" textAnchor="middle" fill="#BAE6FD" fontSize="12" fontWeight="bold">
            EVERY 20 MIN • LOOK 20 FT AWAY • FOR 20 SEC
          </text>
        </svg>
      );

    case 'fitness_movement':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#0E2E26" />
          <circle cx="240" cy="148" r="96" fill="#10B981" fillOpacity="0.16" className="breath-ring" />
          <g transform="translate(178, 66)" className="char-breath">
            <circle cx="62" cy="30" r="22" fill="#F2B892" />
            <path d="M40 72 L64 56 L92 78 L80 128 L52 128 Z" fill="#34D399" />
            <line x1="60" y1="126" x2="36" y2="178" stroke="#A7F3D0" strokeWidth="10" strokeLinecap="round" />
            <line x1="76" y1="126" x2="96" y2="178" stroke="#6EE7B7" strokeWidth="10" strokeLinecap="round" />
          </g>
          <text x="240" y="294" textAnchor="middle" fill="#D1FAE5" fontSize="12" fontWeight="bold">
            DAILY MOVEMENT BREAKS • CIRCULATION & VITALITY
          </text>
        </svg>
      );

    case 'hygiene_routine':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="340" fill="#0B2936" />
          <circle cx="240" cy="148" r="88" fill="#38BDF8" fillOpacity="0.14" className="breath-ring" />
          <g className="ambient-float">
            <path
              d="M240 58 C240 58 302 126 302 172 C302 206 274 234 240 234 C206 234 178 206 178 172 C178 126 240 58 240 58 Z"
              fill="#38BDF8"
              fillOpacity="0.85"
            />
            <path d="M214 172 L232 192 L270 148" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <text x="240" y="290" textAnchor="middle" fill="#BAE6FD" fontSize="12" fontWeight="bold">
            20-SEC HANDWASH • ORAL CARE • CLEAN WORKSPACES
          </text>
        </svg>
      );

    default:
      return (
        <div className="h-full w-full p-6">
          <MedicalIllustration type={fallbackIllustration || 'lifestyle'} />
        </div>
      );
  }
}
