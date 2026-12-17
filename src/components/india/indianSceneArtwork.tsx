import React from 'react';
import type { IndianFact, IndianStoryScene } from '../../types/health';

export const renderIndianStoryArtwork = (
  scene: IndianStoryScene,
  fact: IndianFact
): React.ReactNode => {
  switch (scene.visualKind) {
    case 'tulsi_courtyard_water':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="dawnSky2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#091D2C" />
              <stop offset="50%" stopColor="#124559" />
              <stop offset="100%" stopColor="#EA580C" stopOpacity="0.65" />
            </linearGradient>
            <radialGradient id="sunHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FDE047" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="440" fill="url(#dawnSky2)" />
          {/* Background Distant Heritage Domes */}
          <path d="M0 295 L85 245 L165 280 L250 230 L345 285 L520 270 L660 220 L800 265 V440 H0 Z" fill="#0B2230" fillOpacity="0.7" />
          {/* Warm Morning Sun Rays */}
          <circle cx="655" cy="92" r="95" fill="url(#sunHalo)" className="scene-bubble" />
          <circle cx="655" cy="92" r="34" fill="#FDE047" />
          {/* Courtyard Terracotta Tiles & Carved Veranda Arches */}
          <rect x="0" y="302" width="800" height="138" fill="#431407" />
          <rect x="0" y="302" width="800" height="10" fill="#9A3412" />
          <rect x="34" y="42" width="26" height="270" rx="4" fill="#7C2D12" />
          <path d="M46 72 Q145 18 245 72" fill="none" stroke="#B45309" strokeWidth="10" />
          <path d="M245 72 Q345 18 445 72" fill="none" stroke="#B45309" strokeWidth="10" />
          {/* Floating Dust Motes */}
          <circle cx="290" cy="140" r="3" fill="#FDE68A" className="dust-mote" />
          <circle cx="480" cy="115" r="2.5" fill="#FDE68A" className="dust-mote" />
          <circle cx="560" cy="195" r="3.5" fill="#A7F3D0" className="dust-mote" />
          {/* Detailed Tulsi Vrindavan Planter */}
          <g transform="translate(360, 198)">
            <rect x="6" y="46" width="112" height="92" rx="8" fill="#B45309" stroke="#FDBA74" strokeWidth="2.5" />
            <rect x="-8" y="34" width="140" height="16" rx="5" fill="#D97706" />
            <polygon points="44,72 80,72 62,102" fill="#FEF3C7" fillOpacity="0.22" />
            <g className="leaf-sway">
              <path d="M62 34 Q62 -10 62 -34" stroke="#15803D" strokeWidth="5" strokeLinecap="round" />
              <ellipse cx="36" cy="4" rx="22" ry="11" transform="rotate(-28 36 4)" fill="#22C55E" />
              <ellipse cx="88" cy="2" rx="22" ry="11" transform="rotate(28 88 2)" fill="#16A34A" />
              <ellipse cx="44" cy="-20" rx="18" ry="10" transform="rotate(-18 44 -20)" fill="#4ADE80" />
              <ellipse cx="80" cy="-22" rx="18" ry="10" transform="rotate(18 80 -22)" fill="#22C55E" />
              <ellipse cx="62" cy="-42" rx="14" ry="8" fill="#86EFAC" />
            </g>
          </g>
          {/* Animated Indian Grandmother with Expressive Eyes & Watering Arm */}
          <g transform="translate(185, 118)" className="char-bob">
            <circle cx="48" cy="30" r="14" fill="#CBD5E1" />
            <circle cx="66" cy="38" r="25" fill="#C68B59" />
            <ellipse cx="76" cy="36" rx="2.6" ry="3.2" fill="#0F172A" className="char-eye" />
            <circle cx="74" cy="26" r="2.5" fill="#DC2626" />
            <path d="M64 49 Q74 55 82 49" fill="none" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" className="char-mouth" />
            {/* Silk Cotton Saree with Golden Border */}
            <path d="M36 68 C36 56 98 56 102 82 L112 204 H22 Z" fill="#0F766E" />
            <path d="M40 70 L98 134 L82 162 L28 100 Z" fill="#FDE68A" fillOpacity="0.9" />
            {/* Animated Pouring Forearm + Brass Lota */}
            <g className="char-arm">
              <path d="M84 82 L118 98" stroke="#C68B59" strokeWidth="11" strokeLinecap="round" />
              <path d="M114 88 L146 96 L138 118 L108 110 Z" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1.5" />
              <circle cx="150" cy="122" r="3.8" fill="#7DD3FC" className="scene-water" />
              <circle cx="158" cy="142" r="4.2" fill="#38BDF8" className="scene-water" />
              <circle cx="152" cy="164" r="3.4" fill="#BAE6FD" className="scene-water" />
            </g>
          </g>
        </svg>
      );

    case 'tulsi_child_curious':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="verandaWarm" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0E2A38" />
              <stop offset="100%" stopColor="#134E4A" />
            </linearGradient>
          </defs>
          <rect width="800" height="440" fill="url(#verandaWarm)" />
          <rect x="0" y="310" width="800" height="130" fill="#1E293B" />
          <circle cx="170" cy="95" r="75" fill="#FDE047" fillOpacity="0.12" className="scene-bubble" />
          {/* Potted Tulsi foreground right */}
          <g transform="translate(570, 200)" className="leaf-sway">
            <rect x="0" y="40" width="94" height="76" rx="8" fill="#B45309" />
            <circle cx="47" cy="4" r="38" fill="#22C55E" fillOpacity="0.9" />
            <circle cx="24" cy="18" r="24" fill="#16A34A" />
            <circle cx="70" cy="18" r="24" fill="#4ADE80" fillOpacity="0.85" />
          </g>
          {/* Grandmother Listening Kindly */}
          <g transform="translate(150, 120)" className="char-bob">
            <circle cx="48" cy="28" r="13" fill="#E2E8F0" />
            <circle cx="64" cy="36" r="25" fill="#C68B59" />
            <ellipse cx="74" cy="35" rx="2.6" ry="3.2" fill="#0F172A" className="char-eye" />
            <circle cx="72" cy="26" r="2.4" fill="#DC2626" />
            <path d="M62 47 Q72 53 80 47" fill="none" stroke="#78350F" strokeWidth="2.4" />
            <path d="M36 66 C36 56 94 56 98 80 L106 196 H24 Z" fill="#0D9488" />
          </g>
          {/* Curious Schoolboy with Satchel */}
          <g transform="translate(365, 178)" className="char-bob">
            <circle cx="48" cy="32" r="22" fill="#D49B6A" />
            <path d="M26 26 C26 6 70 6 70 26 Z" fill="#0F172A" />
            <ellipse cx="42" cy="32" rx="2.5" ry="3" fill="#0F172A" className="char-eye" />
            <ellipse cx="56" cy="32" rx="2.5" ry="3" fill="#0F172A" className="char-eye" />
            <ellipse cx="49" cy="44" rx="4" ry="3.5" fill="#7C2D12" className="char-mouth" />
            <path d="M26 58 C26 50 72 50 74 68 L78 138 H18 Z" fill="#0EA5E9" />
            <g className="char-arm">
              <path d="M72 72 L106 58" stroke="#D49B6A" strokeWidth="9" strokeLinecap="round" />
            </g>
            <rect x="12" y="66" width="20" height="44" rx="6" fill="#F59E0B" />
          </g>
        </svg>
      );

    case 'tulsi_grandma_story':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="440" fill="#0B2622" />
          <circle cx="400" cy="185" r="155" fill="#10B981" fillOpacity="0.14" className="scene-bubble" />
          <circle cx="240" cy="110" r="3" fill="#A7F3D0" className="dust-mote" />
          <circle cx="560" cy="130" r="3.5" fill="#FDE68A" className="dust-mote" />
          {/* Steaming Brass Kadha Herbal Infusion */}
          <g transform="translate(330, 175)" className="scene-float">
            <path d="M18 48 H122 L108 118 C105 132 35 132 32 118 Z" fill="#D97706" stroke="#FDE68A" strokeWidth="2.5" />
            <ellipse cx="70" cy="48" rx="52" ry="14" fill="#FEF3C7" />
            <ellipse cx="70" cy="50" rx="40" ry="9" fill="#15803D" />
            <path d="M48 24 Q58 4 48 -18" fill="none" stroke="#E2E8F0" strokeWidth="4.5" strokeLinecap="round" className="scene-water" />
            <path d="M84 22 Q94 2 84 -20" fill="none" stroke="#E2E8F0" strokeWidth="4.5" strokeLinecap="round" className="scene-water" />
            <ellipse cx="105" cy="118" rx="22" ry="10" transform="rotate(-18 105 118)" fill="#22C55E" />
          </g>
          <text x="400" y="365" textAnchor="middle" fill="#A7F3D0" fontSize="15" fontWeight="bold">
            DAILY PLANT CARE • SEASONAL HERBAL WARMTH
          </text>
        </svg>
      );

    case 'tulsi_molecules':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="440" fill="#071F26" />
          <circle cx="290" cy="210" r="145" fill="#22C55E" fillOpacity="0.1" className="scene-bubble" />
          {/* Rich Botanical Emerald Leaf Cross-Section */}
          <path d="M150 325 C155 135 295 55 435 90 C410 245 320 345 150 325 Z" fill="#15803D" stroke="#4ADE80" strokeWidth="4.5" />
          <path d="M150 325 Q295 215 415 102" fill="none" stroke="#86EFAC" strokeWidth="4" />
          <line x1="255" y1="242" x2="225" y2="175" stroke="#86EFAC" strokeWidth="2.5" />
          <line x1="315" y1="190" x2="365" y2="218" stroke="#86EFAC" strokeWidth="2.5" />
          {/* Eugenol + Ursolic Acid Badges */}
          <g transform="translate(465, 86)" className="scene-float">
            <rect width="275" height="98" rx="18" fill="#0F172A" fillOpacity="0.9" stroke="#34D399" strokeWidth="2.5" />
            <polygon points="50,26 70,38 70,60 50,72 30,60 30,38" fill="none" stroke="#6EE7B7" strokeWidth="3.2" />
            <text x="95" y="45" fill="#ECFDF5" fontSize="16" fontWeight="bold">EUGENOL</text>
            <text x="95" y="68" fill="#A7F3D0" fontSize="12">Aromatic essential oil leaf phenol</text>
          </g>
          <g transform="translate(465, 212)" className="scene-bubble">
            <rect width="275" height="98" rx="18" fill="#0F172A" fillOpacity="0.9" stroke="#38BDF8" strokeWidth="2.5" />
            <circle cx="50" cy="49" r="21" fill="none" stroke="#7DD3FC" strokeWidth="3" />
            <circle cx="50" cy="49" r="8" fill="#38BDF8" />
            <text x="95" y="45" fill="#F0F9FF" fontSize="16" fontWeight="bold">URSOLIC ACID</text>
            <text x="95" y="68" fill="#BAE6FD" fontSize="12">Studied leaf triterpenoid compound</text>
          </g>
        </svg>
      );

    case 'diya_dusk_home':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="diyaAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#111827" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="440" fill="#0D1321" />
          <circle cx="400" cy="195" r="200" fill="url(#diyaAura)" className="scene-bubble" />
          <rect x="0" y="310" width="800" height="130" fill="#27170C" />
          <g transform="translate(295, 195)">
            <path d="M12 65 Q105 138 198 65 L154 102 Q105 118 56 102 Z" fill="#C2410C" stroke="#FB923C" strokeWidth="3" />
            <ellipse cx="105" cy="65" rx="93" ry="18" fill="#7C2D12" />
            <path d="M105 2 C128 34 128 56 105 62 C82 56 82 34 105 2 Z" fill="#F59E0B" className="scene-flame" />
            <path d="M105 22 C116 40 116 52 105 57 C94 52 94 40 105 22 Z" fill="#FEF08A" className="scene-flame" />
          </g>
          <text x="400" y="54" textAnchor="middle" fill="#FDE68A" fontSize="14" fontWeight="bold" letterSpacing="2">
            WARM AMBER TWILIGHT TRADITION
          </text>
        </svg>
      );

    case 'diya_circadian_amber':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="440" fill="#091526" />
          <g transform="translate(65, 92)" className="scene-float">
            <rect width="310" height="205" rx="22" fill="#17253B" stroke="#38BDF8" strokeWidth="2.5" />
            <text x="26" y="42" fill="#7DD3FC" fontSize="14" fontWeight="bold">HARSH BLUE-WHITE LED AT NIGHT</text>
            <path d="M26 118 Q95 62 155 118 T284 118" fill="none" stroke="#38BDF8" strokeWidth="5" className="scene-wave" />
            <text x="26" y="168" fill="#CBD5E1" fontSize="12">Activates melanopsin alertness pathways</text>
          </g>
          <g transform="translate(425, 92)" className="scene-float">
            <rect width="310" height="205" rx="22" fill="#2A1C0E" stroke="#FBBF24" strokeWidth="2.5" />
            <text x="26" y="42" fill="#FDE68A" fontSize="14" fontWeight="bold">LOW WARM AMBER ILLUMINATION</text>
            <path d="M26 118 Q155 102 284 118" fill="none" stroke="#F59E0B" strokeWidth="5" />
            <text x="26" y="168" fill="#FDE68A" fontSize="12">Respects natural evening melatonin rise</text>
          </g>
        </svg>
      );

    case 'rangoli_threshold':
    case 'rangoli_geometry_nature':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="440" fill="#13221F" />
          {/* Granite Threshold Floor Texture */}
          <rect x="40" y="30" width="720" height="320" rx="28" fill="#0F1B18" stroke="#F59E0B" strokeOpacity="0.35" strokeWidth="3" />
          <g transform="translate(400, 190)" className="scene-float">
            <circle r="132" fill="none" stroke="#FBBF24" strokeWidth="4" strokeDasharray="14 8" />
            <circle r="96" fill="none" stroke="#34D399" strokeWidth="5" />
            <polygon points="0,-118 30,-30 118,0 30,30 0,118 -30,30 -118,0 -30,-30" fill="#F59E0B" fillOpacity="0.32" stroke="#FDE68A" strokeWidth="3" />
            <polygon points="-78,-78 0,-32 78,-78 32,0 78,78 0,32 -78,78 -32,0" fill="#10B981" fillOpacity="0.35" stroke="#A7F3D0" strokeWidth="2.5" />
            <circle r="20" fill="#FEF3C7" />
          </g>
          <text x="400" y="392" textAnchor="middle" fill="#FDE68A" fontSize="14" fontWeight="bold">
            GEOMETRIC DOT SYMMETRY • RICE-FLOUR ECOLOGY
          </text>
        </svg>
      );

    case 'footwear_threshold':
    case 'footwear_microbes_shield':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="440" fill="#0E2230" />
          <rect x="396" y="35" width="8" height="340" fill="#38BDF8" fillOpacity="0.55" />
          <text x="200" y="68" textAnchor="middle" fill="#FDBA74" fontSize="14" fontWeight="bold">OUTDOOR STREET THRESHOLD</text>
          <text x="600" y="68" textAnchor="middle" fill="#6EE7B7" fontSize="14" fontWeight="bold">CLEAN HOME MATS</text>
          <g transform="translate(115, 165)" className="scene-float">
            <rect width="160" height="66" rx="24" fill="#B45309" />
            <circle cx="38" cy="100" r="11" fill="#FBBF24" opacity="0.8" />
            <circle cx="92" cy="108" r="9" fill="#FB7185" opacity="0.8" />
            <text x="80" y="148" textAnchor="middle" fill="#FED7AA" fontSize="12">Soil grit & street pollen paused</text>
          </g>
          <g transform="translate(520, 148)" className="scene-bubble">
            <path d="M80 10 L146 38 V92 C146 135 80 165 80 165 C80 165 14 135 14 92 V38 Z" fill="#10B981" fillOpacity="0.85" />
            <path d="M54 88 L72 108 L108 66" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'bell_temple_arch':
    case 'bell_acoustics_focus':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="440" fill="#17142B" />
          {/* Carved Stone Pillars & Arch */}
          <rect x="115" y="40" width="44" height="360" fill="#312E59" />
          <rect x="641" y="40" width="44" height="360" fill="#312E59" />
          <path d="M135 60 Q400 -5 665 60" fill="none" stroke="#4F46E5" strokeOpacity="0.5" strokeWidth="14" />
          <circle cx="400" cy="192" r="82" fill="none" stroke="#FBBF24" strokeOpacity="0.5" strokeWidth="4" className="scene-bubble" />
          <circle cx="400" cy="192" r="138" fill="none" stroke="#FDE68A" strokeOpacity="0.3" strokeWidth="3" className="scene-bubble" />
          <g transform="translate(335, 86)" className="leaf-sway">
            <line x1="65" y1="-40" x2="65" y2="10" stroke="#F59E0B" strokeWidth="6" />
            <path d="M65 10 C32 10 24 44 18 112 L6 132 H124 L112 112 C106 44 98 10 65 10 Z" fill="#F59E0B" stroke="#FEF08A" strokeWidth="3" />
            <circle cx="65" cy="136" r="11" fill="#D97706" />
          </g>
          <text x="400" y="382" textAnchor="middle" fill="#FDE68A" fontSize="14" fontWeight="bold">
            BRONZE HARMONICS • ATTENTIVE TRANSITION
          </text>
        </svg>
      );

    case 'sankranti_kites_sun':
    case 'sankranti_sesame_jaggery':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="440" fill="#0B3354" />
          <circle cx="655" cy="92" r="52" fill="#FDE047" className="scene-bubble" />
          <g transform="translate(200, 74)" className="scene-float">
            <polygon points="65,0 130,65 65,150 0,65" fill="#F59E0B" stroke="#FEF08A" strokeWidth="3" />
            <line x1="65" y1="0" x2="65" y2="150" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M65 150 Q45 205 78 245" fill="none" stroke="#FDE68A" strokeWidth="3" />
          </g>
          <g transform="translate(430, 118)" className="leaf-sway">
            <polygon points="55,0 110,55 55,130 0,55" fill="#10B981" stroke="#A7F3D0" strokeWidth="3" />
          </g>
          <rect x="190" y="308" width="420" height="54" rx="18" fill="#0F172A" fillOpacity="0.8" />
          <text x="400" y="340" textAnchor="middle" fill="#FDE68A" fontSize="14" fontWeight="bold">
            WINTER SUNLIGHT • SESAME MINERALS • HARVEST JOY
          </text>
        </svg>
      );

    case 'curd_thali':
    case 'curd_probiotics':
    case 'chaas_earthen_pot':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="440" fill="#0C2621" />
          <circle cx="400" cy="188" r="118" fill="#F8FAFC" stroke="#5EEAD4" strokeWidth="6" className="scene-float" />
          <ellipse cx="400" cy="186" rx="88" ry="62" fill="#FEFCE8" />
          <circle cx="366" cy="174" r="15" fill="#10B981" fillOpacity="0.78" className="scene-bubble" />
          <circle cx="426" cy="166" r="19" fill="#14B8A6" fillOpacity="0.78" className="scene-bubble" />
          <circle cx="398" cy="212" r="15" fill="#34D399" fillOpacity="0.78" className="scene-bubble" />
          <text x="400" y="368" textAnchor="middle" fill="#CCFBF1" fontSize="14" fontWeight="bold">
            LIVE LACTOBACILLI CULTURES • CALCIUM • GUT COMFORT
          </text>
        </svg>
      );

    case 'turmeric_spice_box':
    case 'turmeric_piperine':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="440" fill="#21160A" />
          <g transform="translate(180, 108)" className="scene-float">
            <circle cx="80" cy="80" r="70" fill="#F59E0B" stroke="#FDE047" strokeWidth="5" />
            <text x="80" y="86" textAnchor="middle" fill="#451A03" fontSize="18" fontWeight="bold">HALDI</text>
          </g>
          <text x="400" y="196" textAnchor="middle" fill="#FDE68A" fontSize="36" fontWeight="bold">+</text>
          <g transform="translate(460, 108)" className="scene-float">
            <circle cx="80" cy="80" r="70" fill="#1E293B" stroke="#94A3B8" strokeWidth="5" />
            <text x="80" y="86" textAnchor="middle" fill="#F8FAFC" fontSize="16" fontWeight="bold">PEPPER</text>
          </g>
          <text x="400" y="356" textAnchor="middle" fill="#FDE68A" fontSize="14" fontWeight="bold">
            PIPERINE ENHANCES CURCUMIN BIOAVAILABILITY NATURALLY
          </text>
        </svg>
      );

    case 'millets_harvest':
    case 'millets_nutrition_bars':
    case 'idli_steam_kitchen':
    case 'fermentation_bubbles':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="440" fill="#10271D" />
          {/* Golden Grain Stalks & Fermented Steam Motif */}
          <g transform="translate(90, 90)" className="leaf-sway">
            <path d="M40 240 Q55 130 40 40" stroke="#FBBF24" strokeWidth="6" fill="none" />
            <ellipse cx="40" cy="52" rx="18" ry="38" fill="#F59E0B" />
            <path d="M90 240 Q105 140 90 60" stroke="#FBBF24" strokeWidth="6" fill="none" />
            <ellipse cx="90" cy="70" rx="16" ry="32" fill="#D97706" />
          </g>
          <g transform="translate(245, 86)" className="scene-float">
            <rect width="465" height="215" rx="22" fill="#0F172A" fillOpacity="0.82" stroke="#34D399" strokeWidth="2.5" />
            <text x="30" y="42" fill="#A7F3D0" fontSize="15" fontWeight="bold">TRADITIONAL NUTRITION SYNERGY</text>
            <rect x="30" y="76" width="360" height="22" rx="11" fill="#10B981" />
            <text x="30" y="67" fill="#ECFDF5" fontSize="12">Dietary Fiber & Slow Carbohydrate Release</text>
            <rect x="30" y="138" width="310" height="22" rx="11" fill="#F59E0B" />
            <text x="30" y="129" fill="#FEF3C7" fontSize="12">Bioavailable Calcium, Iron & Fermented Protein</text>
          </g>
        </svg>
      );

    case 'stepwell_baoli_cutaway':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="440" fill="#1C1929" />
          {/* Subterranean Stepped Sandstone Vav Terraces */}
          <rect x="70" y="70" width="660" height="28" fill="#D97706" />
          <rect x="130" y="110" width="540" height="28" fill="#B45309" />
          <rect x="190" y="150" width="420" height="28" fill="#92400E" />
          <rect x="250" y="190" width="300" height="28" fill="#78350F" />
          {/* Cool Shaded Groundwater Aquifer */}
          <rect x="220" y="230" width="360" height="105" rx="12" fill="#0284C7" fillOpacity="0.82" className="scene-bubble" />
          <path d="M240 265 Q340 250 400 265 T560 265" fill="none" stroke="#BAE6FD" strokeWidth="4" className="scene-wave" />
          <text x="400" y="380" textAnchor="middle" fill="#BAE6FD" fontSize="14" fontWeight="bold">
            BAOLI / VAV • SUBTERRANEAN AQUIFER • LOW EVAPORATION
          </text>
        </svg>
      );

    case 'nalanda_scholars_hall':
    case 'math_zero_scroll':
    case 'ayurveda_herbal_manuscript':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="440" fill="#1B1325" />
          <circle cx="640" cy="95" r="75" fill="#F59E0B" fillOpacity="0.14" className="scene-bubble" />
          {/* Red-brick Heritage Arches & Illuminated Scholar Scroll */}
          <path d="M60 320 V175 Q140 105 220 175 V320 Z" fill="#7C2D12" fillOpacity="0.65" />
          <path d="M580 320 V175 Q660 105 740 175 V320 Z" fill="#7C2D12" fillOpacity="0.65" />
          <g transform="translate(215, 78)" className="scene-float">
            <rect width="370" height="220" rx="22" fill="#FEF3C7" stroke="#D97706" strokeWidth="5" />
            <text x="185" y="74" textAnchor="middle" fill="#78350F" fontSize="16" fontWeight="bold">
              ANCIENT INDIAN SCHOLARSHIP
            </text>
            <text x="185" y="138" textAnchor="middle" fill="#92400E" fontSize="48" fontWeight="bold">
              0 • 10 • ∞
            </text>
            <text x="185" y="182" textAnchor="middle" fill="#451A03" fontSize="13" fontWeight="bold">
              ARYABHATA • BRAHMAGUPTA • NALANDA • CHARAKA
            </text>
          </g>
        </svg>
      );

    case 'evidence_scale':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="440" fill="#091E2B" />
          <g transform="translate(55, 80)" className="scene-float">
            <rect width="330" height="230" rx="22" fill="#2A1C0F" stroke="#FBBF24" strokeWidth="3" />
            <text x="24" y="42" fill="#FDE68A" fontSize="14" fontWeight="bold">TRADITIONAL BELIEF</text>
            <foreignObject x="24" y="58" width="282" height="152">
              <p className="text-xs sm:text-sm text-amber-100 leading-relaxed">{fact.traditionalBelief}</p>
            </foreignObject>
          </g>
          <g transform="translate(415, 80)" className="scene-float">
            <rect width="330" height="230" rx="22" fill="#0A2B22" stroke="#34D399" strokeWidth="3" />
            <text x="24" y="42" fill="#6EE7B7" fontSize="14" fontWeight="bold">VERIFIED EVIDENCE</text>
            <foreignObject x="24" y="58" width="282" height="152">
              <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">{fact.verifiedEvidence}</p>
            </foreignObject>
          </g>
        </svg>
      );

    case 'takeaway_lantern':
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="440" fill="#0A231F" />
          <circle cx="400" cy="185" r="145" fill="#10B981" fillOpacity="0.16" className="scene-bubble" />
          <g transform="translate(125, 92)" className="scene-float">
            <rect width="550" height="205" rx="26" fill="#064E3B" fillOpacity="0.92" stroke="#6EE7B7" strokeWidth="3.5" />
            <text x="275" y="46" textAnchor="middle" fill="#A7F3D0" fontSize="14" fontWeight="bold">
              KEY TAKEAWAY
            </text>
            <foreignObject x="34" y="68" width="482" height="118">
              <p className="text-center text-sm sm:text-base font-bold text-white leading-relaxed">
                {fact.takeaway}
              </p>
            </foreignObject>
          </g>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
          <rect width="800" height="440" fill="#081C2E" />
          <circle cx="400" cy="190" r="125" fill="#38BDF8" fillOpacity="0.14" className="scene-bubble" />
          <circle cx="210" cy="120" r="3" fill="#BAE6FD" className="dust-mote" />
          <circle cx="590" cy="110" r="3.5" fill="#A7F3D0" className="dust-mote" />
          <path d="M100 230 Q250 110 400 205 T700 175" fill="none" stroke="#34D399" strokeWidth="6" strokeLinecap="round" className="scene-wave" />
          <circle cx="240" cy="175" r="16" fill="#34D399" className="scene-float" />
          <circle cx="400" cy="205" r="20" fill="#FBBF24" className="scene-float" />
          <circle cx="560" cy="178" r="16" fill="#38BDF8" className="scene-float" />
          <text x="400" y="345" textAnchor="middle" fill="#BAE6FD" fontSize="16" fontWeight="bold">
            {scene.environmentLabel.toUpperCase()}
          </text>
        </svg>
      );
  }
};
