// Chapter 05: Light — Foundation Class VII Physics
// Built directly from the uploaded textbook pages (Pages 110–135)

window.LIGHT_DATA = {
  id: 'light',
  title: 'Light',
  subtitle: 'Reflection, Plane & Spherical Mirrors, Periscope & Optics',
  icon: '🔦',
  accent: '#f59e0b',
  soft: '#fef3c7',
  badge: 'Full Textbook Edition • 79 MCQs',
  featured: true,
  description:
    'Explore luminous objects, laws of reflection, plane mirrors, periscopes, kaleidoscopes, concave & convex mirrors, and all 79 Level I & II textbook MCQs!',

  stories: [
    {
      id: 'lt-story-1',
      title: '1. Basics of Light & Straight-Line Travel',
      badge: 'Pages 110–112 • Optics Fundamentals',
      customSvg: `
        <svg viewBox="0 0 420 210" style="width:100%;max-height:250px;background:#fff;border-radius:12px;">
          <!-- Transparent / Translucent / Opaque -->
          <g transform="translate(14,14)">
            <rect width="124" height="182" rx="12" fill="#fffbeb" stroke="#fde68a" stroke-width="2"/>
            <text x="62" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">Transparent</text>
            <line x1="16" y1="78" x2="108" y2="78" stroke="#f59e0b" stroke-width="3"/>
            <line x1="16" y1="98" x2="108" y2="98" stroke="#f59e0b" stroke-width="3"/>
            <rect x="52" y="48" width="20" height="78" rx="4" fill="#bae6fd" fill-opacity="0.45" stroke="#0284c7" stroke-width="2"/>
            <text x="62" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">All light passes</text>
            <text x="62" y="164" text-anchor="middle" font-size="9.5" fill="#78350f">Glass, Water, Air</text>
          </g>
          <g transform="translate(148,14)">
            <rect width="124" height="182" rx="12" fill="#f0f9ff" stroke="#bae6fd" stroke-width="2"/>
            <text x="62" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">Translucent</text>
            <line x1="16" y1="78" x2="52" y2="78" stroke="#f59e0b" stroke-width="3"/>
            <line x1="16" y1="98" x2="52" y2="98" stroke="#f59e0b" stroke-width="3"/>
            <line x1="72" y1="78" x2="108" y2="72" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/>
            <line x1="72" y1="98" x2="108" y2="104" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/>
            <rect x="52" y="48" width="20" height="78" rx="4" fill="#cbd5e1" fill-opacity="0.75" stroke="#64748b" stroke-width="2"/>
            <text x="62" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Part of light passes</text>
            <text x="62" y="164" text-anchor="middle" font-size="9.5" fill="#475569">Frosted glass, Wax</text>
          </g>
          <g transform="translate(282,14)">
            <rect width="124" height="182" rx="12" fill="#fef2f2" stroke="#fecaca" stroke-width="2"/>
            <text x="62" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">Opaque</text>
            <line x1="16" y1="78" x2="52" y2="78" stroke="#f59e0b" stroke-width="3"/>
            <line x1="16" y1="98" x2="52" y2="98" stroke="#f59e0b" stroke-width="3"/>
            <rect x="52" y="48" width="20" height="78" rx="4" fill="#334155" stroke="#0f172a" stroke-width="2"/>
            <text x="90" y="92" text-anchor="middle" font-size="16">🚫</text>
            <text x="62" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">No light passes</text>
            <text x="62" y="164" text-anchor="middle" font-size="9.5" fill="#7f1d1d">Wood, Desk, Chair</text>
          </g>
        </svg>
      `,
      caption: 'Materials are grouped into Transparent, Translucent, and Opaque based on how much light passes through them.',
      lead: 'Light is a form of electromagnetic energy that causes the sensation of vision. The branch of physics studying light is called Optics!',
      points: [
        '<strong>Luminous vs Non-Luminous:</strong> Luminous objects emit their own light (Sun, stars, bulb, candle). Non-luminous objects reflect light from luminous sources (Moon, planets, wood, table).',
        '<strong>3 Media Types:</strong> <strong>Transparent</strong> (glass, water, air) lets all light pass; <strong>Translucent</strong> (frosted glass, greased paper) lets part pass; <strong>Opaque</strong> (wood, chair) blocks light completely.',
        '<strong>Rectilinear Propagation:</strong> Light always travels in a <strong>straight line</strong>! That is why you can see a candle through a straight pipe, but not through a bent pipe.',
        '<strong>Speed of Light:</strong> In vacuum or air, light zooms at <strong>3 × 10⁸ m/s</strong>! At a boundary between two media, light can undergo <strong>Reflection</strong>, <strong>Refraction</strong>, or <strong>Absorption</strong>.'
      ],
      funFact: 'The Moon looks bright at night, yet it is a NON-luminous object — it only shines because it reflects sunlight!',
      quickCheck: {
        question: 'Quick Check: Which of the following is a natural LUMINOUS source of light?',
        options: ['Moon', 'Stars', 'Table', 'Electric bulb'],
        correct: 1,
        explanation: 'Stars (including our Sun) are natural luminous sources that produce their own light. The Moon only reflects sunlight!'
      }
    },
    {
      id: 'lt-story-2',
      title: '2. Reflection of Light & Its Two Laws',
      badge: 'Pages 113–115 • Laws of Reflection',
      customSvg: `
        <svg viewBox="0 0 420 210" style="width:100%;max-height:250px;background:#fff;border-radius:12px;">
          <!-- Mirror -->
          <line x1="40" y1="162" x2="380" y2="162" stroke="#1e293b" stroke-width="5"/>
          <g stroke="#94a3b8" stroke-width="2">
            <line x1="55" y1="162" x2="45" y2="174"/><line x1="85" y1="162" x2="75" y2="174"/>
            <line x1="115" y1="162" x2="105" y2="174"/><line x1="145" y1="162" x2="135" y2="174"/>
            <line x1="175" y1="162" x2="165" y2="174"/><line x1="205" y1="162" x2="195" y2="174"/>
            <line x1="235" y1="162" x2="225" y2="174"/><line x1="265" y1="162" x2="255" y2="174"/>
            <line x1="295" y1="162" x2="285" y2="174"/><line x1="325" y1="162" x2="315" y2="174"/>
            <line x1="355" y1="162" x2="345" y2="174"/>
          </g>
          <!-- Normal -->
          <line x1="210" y1="24" x2="210" y2="162" stroke="#64748b" stroke-width="2.5" stroke-dasharray="6 4"/>
          <text x="210" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#475569">Normal (N)</text>
          <!-- Incident Ray -->
          <line x1="86" y1="44" x2="210" y2="162" stroke="#4f46e5" stroke-width="4"/>
          <text x="116" y="42" font-size="11.5" font-weight="800" fill="#4f46e5">Incident Ray (AB)</text>
          <!-- Reflected Ray -->
          <line x1="210" y1="162" x2="334" y2="44" stroke="#f59e0b" stroke-width="4"/>
          <text x="296" y="42" text-anchor="middle" font-size="11.5" font-weight="800" fill="#d97706">Reflected Ray (BC)</text>
          <!-- Angles -->
          <path d="M180 133 A42 42 0 0 1 210 120" fill="none" stroke="#4f46e5" stroke-width="2.5"/>
          <path d="M210 120 A42 42 0 0 1 240 133" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
          <text x="193" y="114" font-size="13" font-weight="800" fill="#4f46e5">∠i</text>
          <text x="220" y="114" font-size="13" font-weight="800" fill="#d97706">∠r</text>
          <circle cx="210" cy="162" r="5" fill="#ef4444"/>
          <text x="210" y="196" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">Law 1: ∠i = ∠r  •  Point of Incidence (B)</text>
        </svg>
      `,
      caption: 'At the point of incidence, the angle of incidence (∠i) is always equal to the angle of reflection (∠r).',
      lead: 'When light hits a smooth polished surface (mirror) and bounces back into the same medium, it is called Reflection of Light.',
      points: [
        '<strong>Key Terms:</strong> <strong>Normal (BN)</strong> is perpendicular to the mirror at the point of incidence. <strong>∠i</strong> is between Incident Ray & Normal; <strong>∠r</strong> is between Reflected Ray & Normal.',
        '<strong>Law 1 of Reflection:</strong> The angle of incidence is always equal to the angle of reflection (<strong>∠i = ∠r</strong>).',
        '<strong>Law 2 of Reflection:</strong> The incident ray, reflected ray, and the normal at the point of incidence all lie in the <strong>same plane</strong>.',
        '<strong>Real vs Virtual Image:</strong> A <strong>Real image</strong> is formed by actual meeting of rays and <strong>can</strong> be caught on a screen. A <strong>Virtual image</strong> only appears to meet and <strong>cannot</strong> be caught on a screen.'
      ],
      funFact: 'If a ray hits a mirror straight along the normal (perpendicular), ∠i = 0°, so ∠r = 0° — it bounces straight back along the exact same path!',
      quickCheck: {
        question: 'Quick Check: If the angle of incidence is 50°, what is the angle between the incident ray and the reflected ray?',
        options: ['50°', '80°', '100°', '130°'],
        correct: 2,
        explanation: 'Since ∠r = ∠i = 50°, the total angle between incident and reflected rays is 50° + 50° = 100°!'
      }
    },
    {
      id: 'lt-story-3',
      title: '3. Plane Mirrors, Periscope & Kaleidoscope',
      badge: 'Pages 115–118 • Plane Mirror Wonders',
      customSvg: `
        <svg viewBox="0 0 420 210" style="width:100%;max-height:250px;background:#fff;border-radius:12px;">
          <!-- Plane Mirror -->
          <g transform="translate(12,14)">
            <rect width="190" height="182" rx="12" fill="#eef2ff" stroke="#c7d2fe" stroke-width="2"/>
            <text x="95" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#3730a3">Plane Mirror (u = v)</text>
            <line x1="95" y1="38" x2="95" y2="148" stroke="#1e293b" stroke-width="4"/>
            <line x1="48" y1="138" x2="48" y2="70" stroke="#4f46e5" stroke-width="4"/>
            <polygon points="48,60 42,74 54,74" fill="#4f46e5"/>
            <line x1="142" y1="138" x2="142" y2="70" stroke="#0ea5e9" stroke-width="3.5" stroke-dasharray="5 3"/>
            <polygon points="142,60 136,74 148,74" fill="#0ea5e9"/>
            <text x="48" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#4f46e5">Object (u)</text>
            <text x="142" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#0284c7">Virtual Image (v)</text>
            <text x="95" y="173" text-anchor="middle" font-size="9.5" font-weight="800" fill="#3730a3">N = (360° / θ) − 1</text>
          </g>
          <!-- Periscope & Kaleidoscope -->
          <g transform="translate(216,14)">
            <rect width="192" height="182" rx="12" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"/>
            <text x="96" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">Periscope (45° Mirrors)</text>
            <path d="M36 52 H112 V146 H162" fill="none" stroke="#94a3b8" stroke-width="22" stroke-linejoin="miter"/>
            <path d="M36 52 H112 V146 H162" fill="none" stroke="#f59e0b" stroke-width="3" stroke-dasharray="6 3"/>
            <line x1="100" y1="40" x2="124" y2="64" stroke="#0284c7" stroke-width="4"/>
            <line x1="100" y1="134" x2="124" y2="158" stroke="#0284c7" stroke-width="4"/>
            <text x="148" y="56" font-size="10" font-weight="800" fill="#0369a1">45° M₁</text>
            <text x="72" y="152" font-size="10" font-weight="800" fill="#0369a1">45° M₂</text>
            <text x="96" y="173" text-anchor="middle" font-size="9.5" font-weight="800" fill="#047857">Kaleidoscope: 3 mirrors at 60°</text>
          </g>
        </svg>
      `,
      caption: 'Plane mirrors form virtual, erect, laterally inverted images at equal distance (u = v) and power periscopes & kaleidoscopes!',
      lead: 'Every time you look in a flat bathroom mirror, you see a virtual, upright, same-size copy of yourself flipped left-to-right!',
      points: [
        '<strong>4 Image Properties:</strong> (1) Same size as object, (2) Same distance behind mirror (<strong>u = v</strong>), (3) <strong>Laterally inverted</strong> (left ↔ right, like AMBULANCE!), (4) <strong>Virtual and erect</strong>.',
        '<strong>Special Rules:</strong> Minimum mirror height to see your full body = <strong>Half your height (H/2)</strong>. If you walk at speed v towards a mirror, your image approaches YOU at <strong>2v</strong>!',
        '<strong>Two Inclined Mirrors Formula:</strong> Number of images <strong>N = (360° / θ) − 1</strong>. Example: at 90° → 3 images; at 60° → 5 images!',
        '<strong>Periscope & Kaleidoscope:</strong> A <strong>Periscope</strong> uses 2 plane mirrors at <strong>45°</strong> to see over walls/trenches. A <strong>Kaleidoscope</strong> uses <strong>3 plane mirrors at 60°</strong> to make colourful symmetric patterns!'
      ],
      funFact: 'Symmetric capital letters like A, H, I, M, O, T, U, V, W, X, Y look completely unchanged in a plane mirror!',
      quickCheck: {
        question: 'Quick Check: How many images are formed by two plane mirrors inclined at 60°?',
        options: ['6', '5', '4', '3'],
        correct: 1,
        explanation: 'Using N = (360° / 60°) − 1 = 6 − 1 = 5 images!'
      }
    },
    {
      id: 'lt-story-4',
      title: '4. Spherical Mirrors & Key Terms',
      badge: 'Pages 119–120 • Curved Mirrors',
      customSvg: `
        <svg viewBox="0 0 420 210" style="width:100%;max-height:250px;background:#fff;border-radius:12px;">
          <!-- Concave -->
          <g transform="translate(12,14)">
            <rect width="192" height="182" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
            <text x="96" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">Concave (Converging)</text>
            <line x1="16" y1="100" x2="176" y2="100" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
            <path d="M142 44 Q168 100 142 156" fill="none" stroke="#1e40af" stroke-width="5"/>
            <line x1="20" y1="68" x2="152" y2="68" stroke="#f59e0b" stroke-width="2.5"/>
            <line x1="152" y1="68" x2="72" y2="124" stroke="#f59e0b" stroke-width="2.5"/>
            <line x1="20" y1="132" x2="152" y2="132" stroke="#f59e0b" stroke-width="2.5"/>
            <line x1="152" y1="132" x2="72" y2="76" stroke="#f59e0b" stroke-width="2.5"/>
            <circle cx="106" cy="100" r="4.5" fill="#ef4444"/>
            <circle cx="58" cy="100" r="4" fill="#1e40af"/>
            <circle cx="155" cy="100" r="4" fill="#1e40af"/>
            <text x="58" y="92" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e40af">C</text>
            <text x="106" y="90" text-anchor="middle" font-size="11" font-weight="800" fill="#ef4444">F</text>
            <text x="165" y="95" font-size="10.5" font-weight="800" fill="#1e40af">P</text>
            <text x="96" y="172" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">Reflects inward • Real Focus</text>
          </g>
          <!-- Convex -->
          <g transform="translate(216,14)">
            <rect width="192" height="182" rx="12" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
            <text x="96" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">Convex (Diverging)</text>
            <line x1="16" y1="100" x2="176" y2="100" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
            <path d="M110 44 Q84 100 110 156" fill="none" stroke="#c2410c" stroke-width="5"/>
            <line x1="18" y1="68" x2="100" y2="68" stroke="#f59e0b" stroke-width="2.5"/>
            <line x1="100" y1="68" x2="44" y2="42" stroke="#f59e0b" stroke-width="2.5"/>
            <line x1="100" y1="68" x2="146" y2="100" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="3 3"/>
            <line x1="18" y1="132" x2="100" y2="132" stroke="#f59e0b" stroke-width="2.5"/>
            <line x1="100" y1="132" x2="44" y2="158" stroke="#f59e0b" stroke-width="2.5"/>
            <line x1="100" y1="132" x2="146" y2="100" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="3 3"/>
            <circle cx="146" cy="100" r="4.5" fill="#ef4444"/>
            <circle cx="97" cy="100" r="4" fill="#c2410c"/>
            <text x="146" y="90" text-anchor="middle" font-size="11" font-weight="800" fill="#ef4444">F</text>
            <text x="86" y="95" font-size="10.5" font-weight="800" fill="#c2410c">P</text>
            <text x="96" y="172" text-anchor="middle" font-size="10" font-weight="700" fill="#9a3412">Reflects outward • Virtual Focus</text>
          </g>
        </svg>
      `,
      caption: 'A concave mirror converges parallel rays at a real focus in front; a convex mirror diverges rays from a virtual focus behind.',
      lead: 'A spherical mirror is a curved mirror cut from a hollow glass sphere — just like the shiny inside and outside of a metal spoon!',
      points: [
        '<strong>Concave Mirror:</strong> Outer bulged surface is silvered; reflection happens on the <strong>inner hollow (cave-like)</strong> surface.',
        '<strong>Convex Mirror:</strong> Inner hollow surface is silvered; reflection happens on the <strong>outer bulged</strong> surface.',
        '<strong>Key Parts:</strong> <strong>Pole (P)</strong> = centre of mirror surface; <strong>Centre of Curvature (C)</strong> = centre of the hollow sphere; <strong>Principal Axis</strong> = straight line joining C and P; <strong>Aperture</strong> = width/size of the mirror.',
        '<strong>Golden Formula (R & f):</strong> Focal length (f) is the distance from P to Focus F. It is ALWAYS half the Radius of Curvature: <strong>f = R / 2</strong> (or <strong>R = 2f</strong>)!'
      ],
      funFact: 'Remember "Con-CAVE" goes inward like a cave! If R = 30 cm, then focal length f = 30 ÷ 2 = 15 cm.',
      quickCheck: {
        question: 'Quick Check: The radius of curvature (R) of a convex mirror is 30 cm. What is its focal length (f)?',
        options: ['30 cm', '60 cm', '15 cm', '7.5 cm'],
        correct: 2,
        explanation: 'Focal length f = R / 2 = 30 cm ÷ 2 = 15 cm!'
      }
    },
    {
      id: 'lt-story-5',
      title: '5. Ray Rules & Concave Mirror Images',
      badge: 'Pages 121–123 • Ray Diagrams',
      customSvg: `
        <svg viewBox="0 0 420 210" style="width:100%;max-height:250px;background:#fff;border-radius:12px;">
          <rect x="10" y="10" width="400" height="190" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
          <text x="210" y="32" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">4 Golden Ray Rules (Spherical Mirrors)</text>
          <g font-size="11" font-weight="700" fill="#334155">
            <rect x="22" y="44" width="182" height="64" rx="8" fill="#eef2ff" stroke="#c7d2fe"/>
            <text x="32" y="64" fill="#3730a3">Rule 1: Parallel → Focus (F)</text>
            <text x="32" y="84" font-size="10" fill="#475569">Ray parallel to axis passes</text>
            <text x="32" y="98" font-size="10" fill="#475569">through (or diverges from) F.</text>

            <rect x="216" y="44" width="182" height="64" rx="8" fill="#fef3c7" stroke="#fde68a"/>
            <text x="226" y="64" fill="#92400e">Rule 2: Focus (F) → Parallel</text>
            <text x="226" y="84" font-size="10" fill="#78350f">Ray through F reflects</text>
            <text x="226" y="98" font-size="10" fill="#78350f">parallel to principal axis.</text>

            <rect x="22" y="120" width="182" height="68" rx="8" fill="#ecfdf5" stroke="#a7f3d0"/>
            <text x="32" y="140" fill="#065f46">Rule 3: Through C → Retraces!</text>
            <text x="32" y="160" font-size="10" fill="#047857">Hits mirror along normal (90°),</text>
            <text x="32" y="174" font-size="10" fill="#047857">so it bounces straight back!</text>

            <rect x="216" y="120" width="182" height="68" rx="8" fill="#fce7f3" stroke="#fbcfe8"/>
            <text x="226" y="140" fill="#9d174d">Rule 4: At Pole P → ∠i = ∠r</text>
            <text x="226" y="160" font-size="10" fill="#be185d">Ray striking P reflects at equal</text>
            <text x="226" y="174" font-size="10" fill="#be185d">angle to the principal axis.</text>
          </g>
        </svg>
      `,
      caption: 'Master these 4 simple ray rules to predict any image formed by a concave or convex mirror!',
      lead: 'A concave mirror is a master of disguise — depending on how close the object is, it can make real inverted images OR a giant upright virtual image!',
      points: [
        '<strong>At Infinity →</strong> Image at <strong>F</strong> (Real, inverted, point-sized).',
        '<strong>Beyond C →</strong> Image between <strong>F and C</strong> (Real, inverted, smaller). <strong>At C →</strong> Image at <strong>C</strong> (Real, inverted, <strong>same size</strong>!).',
        '<strong>Between C and F →</strong> Image <strong>beyond C</strong> (Real, inverted, enlarged). <strong>At F →</strong> Image at <strong>infinity</strong> (Real, inverted, highly magnified).',
        '<strong>Between Pole P and Focus F (Special Case!):</strong> Image forms <strong>behind the mirror</strong> — <strong>Virtual, Erect, and Enlarged</strong>! (Used by dentists and in shaving mirrors!)'
      ],
      funFact: 'Concave is the ONLY mirror that can form BOTH real inverted images AND a magnified virtual erect image!',
      quickCheck: {
        question: 'Quick Check: Where should you place an object in front of a concave mirror to get a VIRTUAL, ERECT, and ENLARGED image?',
        options: ['At infinity', 'At centre of curvature C', 'Between pole P and focus F', 'Beyond C'],
        correct: 2,
        explanation: 'When an object is placed very close — between Pole (P) and Focus (F) — a concave mirror forms a virtual, upright, magnified image behind the mirror!'
      }
    },
    {
      id: 'lt-story-6',
      title: '6. Convex Mirrors & Real-Life Mirror Uses',
      badge: 'Pages 124–125 • Everyday Optics',
      customSvg: `
        <svg viewBox="0 0 420 210" style="width:100%;max-height:250px;background:#fff;border-radius:12px;">
          <!-- Concave Uses -->
          <g transform="translate(12,14)">
            <rect width="192" height="182" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
            <text x="96" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">Concave Mirror Uses</text>
            <text x="20" y="56" font-size="11" font-weight="700" fill="#1e3a8a">🚗 Car Headlights & Torches</text>
            <text x="28" y="72" font-size="9.5" fill="#475569">Bulb at F → parallel beam!</text>
            <text x="20" y="100" font-size="11" font-weight="700" fill="#1e3a8a">🦷 Dentist & Shaving Mirror</text>
            <text x="28" y="116" font-size="9.5" fill="#475569">Magnified upright close-up!</text>
            <text x="20" y="144" font-size="11" font-weight="700" fill="#1e3a8a">☀️ Solar Cooker Reflector</text>
            <text x="28" y="160" font-size="9.5" fill="#475569">Focuses sun rays to cook food!</text>
          </g>
          <!-- Convex Uses -->
          <g transform="translate(216,14)">
            <rect width="192" height="182" rx="12" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
            <text x="96" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">Convex Mirror Uses</text>
            <text x="20" y="62" font-size="11" font-weight="700" fill="#7c2d12">🚘 Vehicle Rear-View Mirror</text>
            <text x="28" y="78" font-size="9.5" fill="#475569">Wide field of view + erect</text>
            <text x="28" y="92" font-size="9.5" fill="#475569">diminished traffic view!</text>
            <text x="20" y="126" font-size="11" font-weight="700" fill="#7c2d12">💡 Street Lamp Reflectors</text>
            <text x="28" y="142" font-size="9.5" fill="#475569">Diverges light over a large</text>
            <text x="28" y="156" font-size="9.5" fill="#475569">area of the road!</text>
          </g>
        </svg>
      `,
      caption: 'Concave mirrors concentrate or magnify light; convex mirrors spread light and give a wide field of view!',
      lead: 'From car side mirrors to solar cookers, spherical mirrors are quietly helping us everywhere in daily life!',
      points: [
        '<strong>Convex Mirror Image (ALWAYS the same!):</strong> No matter where the object is placed, a convex mirror ALWAYS forms a <strong>Virtual, Erect, and Diminished (smaller)</strong> image behind the mirror (between P and F).',
        '<strong>Uses of Convex Mirror:</strong> (1) <strong>Rear-view / side-view mirrors</strong> in vehicles (gives a much wider field of view!), (2) <strong>Street lamp reflectors</strong> (spreads light over a large area).',
        '<strong>Uses of Concave Mirror:</strong> (1) <strong>Car headlights, torches & searchlights</strong> (bulb at focus produces a strong parallel beam), (2) <strong>Dentist, shaving & makeup mirrors</strong> (magnified erect image), (3) <strong>Solar cookers</strong> (focuses sunlight to heat food without fuel or pollution!).'
      ],
      funFact: 'Because convex car mirrors make cars look smaller, they warn: "Objects in mirror are closer than they appear!"',
      quickCheck: {
        question: 'Quick Check: Which mirror is used as a reflector in street lamps to spread light over a large area?',
        options: ['Plane mirror', 'Concave mirror', 'Convex mirror', 'Glass slab'],
        correct: 2,
        explanation: 'A convex mirror is a diverging mirror, so it spreads street-lamp light over a wide area of the road!'
      }
    }
  ],

  // ALL 35 LEVEL I TEXTBOOK MCQs (Pages 126–129)
  level1: [
    { num: 1, topic: 'Inclined Mirrors', q: 'The number of images formed by two mirrors inclined at 60 degree is:', options: ['6', '5', '4', '8'], answer: 1, explanation: 'N = (360° / 60°) − 1 = 6 − 1 = 5 images!' },
    { num: 2, topic: 'Inclined Mirrors', q: 'The number of images formed by two mirrors inclined at 180° is', options: ['2', '3', '5', '1'], answer: 3, explanation: 'At 180° the two mirrors form one flat plane mirror: N = (360° / 180°) − 1 = 2 − 1 = 1 image!' },
    { num: 3, topic: 'Lateral Inversion', q: "The word 'AMBULANCE' is written in the", options: ['reverse order on an ambulance.', 'form of its mirror image on an ambulance van.', 'correct order on an ambulance.', 'random order on an ambulance.'], answer: 1, explanation: 'It is written as its laterally inverted mirror image so drivers see it correctly in their rear-view mirror!' },
    { num: 4, topic: 'Plane Mirror', q: 'Image formed by a plane mirror is', options: ['real in nature.', 'virtual in nature.', 'diminished compared to the object size.', 'enlarged compared to the object size.'], answer: 1, explanation: 'A plane mirror always forms a virtual, erect, same-size image behind the mirror.' },
    { num: 5, topic: 'Plane Mirror', q: 'An image formed by a plane mirror is:', options: ['upside down', 'equidistant from mirror as the object', 'smaller than the object.', 'bigger than the object.'], answer: 1, explanation: 'The image distance (v) behind a plane mirror is always equal to the object distance (u) in front of it.' },
    { num: 6, topic: 'Convex Mirror', q: 'By using a convex mirror, we can see an image that is', options: ['real, inverted and enlarged.', 'virtual, erect and diminished.', 'real, erect and diminished.', 'virtual, erect and enlarged.'], answer: 1, explanation: 'A convex mirror always forms a virtual, erect, and diminished (smaller) image.' },
    { num: 7, topic: 'Concave Mirror', q: 'Concave mirror', options: ['has a reflecting surface that bulges inward.', 'has a reflecting surface that bulges outward.', 'is also called as a diverging mirror.', 'is also called a plane mirror.'], answer: 0, explanation: 'A concave mirror has its reflecting surface curved inward (like a cave).' },
    { num: 8, topic: 'Lateral Inversion', q: 'In an image obtained by a plane mirror, the left side of an object appears to be', options: ['the left side of an image.', 'the right side of an image.', 'the top of an image.', 'the bottom of an image.'], answer: 1, explanation: 'Due to lateral inversion, the left side of the object appears as the right side of the image!' },
    { num: 9, topic: 'Media of Light', q: "The light is passed through object 'A' completely then 'A' is", options: ['translucent', 'opaque', 'transparent', 'none of these.'], answer: 2, explanation: 'Objects that allow light to pass through them completely are called transparent.' },
    { num: 10, topic: 'Media of Light', q: 'On the basis of passage of light, objects are classified into', options: ['four types', 'five types', 'three types', 'none of these'], answer: 2, explanation: 'Objects are classified into 3 types: Transparent, Translucent, and Opaque.' },
    { num: 11, topic: 'Sources of Light', q: 'Which of the following is a non-luminous object?', options: ['Sun', 'Lamp', 'Eraser', 'Tube light'], answer: 2, explanation: 'An eraser does not emit its own light — it is non-luminous.' },
    { num: 12, topic: 'Sources of Light', q: 'Natural luminous object among the following is', options: ['tube light', 'bulb', 'moon', 'stars'], answer: 3, explanation: 'Stars are natural luminous objects. (Moon is non-luminous; bulb and tube light are artificial.)' },
    { num: 13, topic: 'Plane Mirror Distance', q: 'If an object is placed at a distance of 0.5 m in front of a plane mirror, the distance between the object and the image formed by the mirror will be', options: ['2 m', '1 m', '0.5 m', '0.25 m'], answer: 1, explanation: 'Object is 0.5 m in front and image is 0.5 m behind the mirror, so total distance = 0.5 + 0.5 = 1 m!' },
    { num: 14, topic: 'Kaleidoscope', q: 'How many mirrors are usually used in a kaleidoscope?', options: ['1', '2', '3', '4'], answer: 2, explanation: 'A kaleidoscope uses 3 plane mirrors inclined at 60° to each other inside a tube.' },
    { num: 15, topic: 'Reflection', q: 'The bouncing back of light from a surface is called:', options: ['Refraction', 'Reflection', 'Dispersion', 'Scattering'], answer: 1, explanation: 'Reflection is the bouncing back of light into the same medium after striking a surface.' },
    { num: 16, topic: 'Ray Rules', q: 'For an incident ray directed towards centre of curvature of a spherical mirror, the reflected ray:', options: ['retraces its path', 'passes through the focus', 'passes through the pole', 'becomes parallel to the principal axis.'], answer: 0, explanation: 'A ray through the centre of curvature strikes the mirror along the normal (90°), so it retraces its exact path!' },
    { num: 17, topic: 'Concave Mirror', q: 'For a concave mirror, when the object is at infinity, the nature of the image formed at focus is:', options: ['virtual, inverted', 'virtual, diminished to a point', 'real, enlarged, inverted', 'real, inverted, diminished to a point'], answer: 3, explanation: 'Parallel rays from infinity converge at F to form a real, inverted, point-sized image.' },
    { num: 18, topic: 'Concave Mirror', q: 'For a concave mirror, when the object is at the centre of curvature, the place and nature of the image formed is:', options: ['at focus, real, inverted', 'at focus, virtual, inverted', 'at centre of curvature, real, inverted, diminished', 'at centre of curvature, real, same size as that of the object'], answer: 3, explanation: 'When an object is at C, a concave mirror forms a real, inverted image of the exact same size at C!' },
    { num: 19, topic: 'Concave Mirror', q: 'For a concave mirror, when the object is at focus, the size of the image formed is:', options: ['magnified', 'highly magnified', 'diminished', 'of the same size'], answer: 1, explanation: 'When the object is at F, the reflected rays become parallel and form an infinitely large (highly magnified) image at infinity!' },
    { num: 20, topic: 'Convex Mirror', q: 'The image formed by a convex mirror is:', options: ['erect and diminished', 'erect and enlarged', 'inverted and diminished', 'inverted and enlarged'], answer: 0, explanation: 'A convex mirror always forms a virtual, erect, and diminished image.' },
    { num: 21, topic: 'Convex Mirror', q: 'For a convex mirror, when the object is in front of the mirror, the image formed is:', options: ['real, upright and magnified', 'real, inverted and diminished', 'virtual, upright and magnified', 'virtual, upright and diminished'], answer: 3, explanation: 'For any object position in front of a convex mirror, the image is virtual, upright (erect), and diminished.' },
    { num: 22, topic: 'Concave Mirror', q: 'A real and enlarged image can be obtained by using a:', options: ['convex mirror', 'plane mirror', 'concave mirror', 'either convex or plane mirror.'], answer: 2, explanation: 'Only a concave mirror can form a real and enlarged image (when object is between C and F).' },
    { num: 23, topic: 'Mirror Uses', q: 'The type of mirror used as a reflector in the street lights is:', options: ['plane mirror', 'convex mirror', 'concave mirror', 'parabolic mirror'], answer: 1, explanation: 'Convex mirrors diverge light over a large area, making them ideal for street lights!' },
    { num: 24, topic: 'Mirror Uses', q: 'The type of mirror used as a shaving mirror in daily life is:', options: ['plane mirror', 'convex mirror', 'concave mirror', 'parabolic mirror'], answer: 2, explanation: 'A concave mirror gives a magnified, erect close-up image when held close to the face (between P and F).' },
    { num: 25, topic: 'Convex Mirror', q: 'Which mirror always forms a diminished image for all positions of the object placed in front of it?', options: ['plane mirror', 'convex mirror', 'concave mirror', 'parabolic mirror'], answer: 1, explanation: 'A convex mirror ALWAYS produces a diminished (smaller) image regardless of object distance.' },
    { num: 26, topic: 'Rectilinear Propagation', q: 'Light travels in', options: ['Curved lines', 'In circular path', 'In straight line', 'Zig-zag path'], answer: 2, explanation: 'Light travels in a straight line — known as rectilinear propagation of light.' },
    { num: 27, topic: 'Convex Mirror', q: 'Image formed by a convex mirror is a', options: ['Virtual image', 'Erect', 'Diminished', 'All of the above'], answer: 3, explanation: 'A convex mirror image is virtual, erect, AND diminished — all of the above!' },
    { num: 28, topic: 'Virtual Image', q: 'A virtual image', options: ['can be formed on the screen', 'cannot be formed on the screen', 'is formed only by the plane mirror', 'is formed only by the convex mirror'], answer: 1, explanation: 'A virtual image only appears to be formed by rays and cannot be obtained on a screen.' },
    { num: 29, topic: 'Mirror Uses', q: 'Which of the following is used as a side view mirror?', options: ['Plane mirror', 'Concave mirror', 'Convex mirror', 'Convex lens'], answer: 2, explanation: 'Convex mirrors are used as side-view / rear-view mirrors because they provide a wide field of view!' },
    { num: 30, topic: 'Plane Mirror', q: 'The nature of image formed by a plane mirror is', options: ['virtual and erect', 'of the same size as the object', 'laterally inverted', 'all the above are correct'], answer: 3, explanation: 'A plane mirror image is virtual & erect, same size as the object, and laterally inverted!' },
    { num: 31, topic: 'Plane Mirror Height', q: 'The minimum height of a plane mirror to see the full size image of a person is equal to', options: ['The height of the person', 'Half the height of the person', 'One-fourth the height of the person', 'Double the height of the person'], answer: 1, explanation: 'A plane mirror needs to be at least half (H/2) of a person’s height to show their full image.' },
    { num: 32, topic: 'Spherical Mirrors', q: 'Mirrors having a curved reflecting surface are called as:', options: ['plane mirror', 'spherical mirrors', 'simple mirror', 'none of the above'], answer: 1, explanation: 'Curved mirrors cut from a hollow sphere are called spherical mirrors.' },
    { num: 33, topic: 'Spherical Mirrors', q: 'Spherical mirror with reflecting surface curved outwards is called', options: ['spherical mirror', 'curved mirror', 'convex mirror.', 'none of the above'], answer: 2, explanation: 'A convex mirror has its reflecting surface bulging outwards.' },
    { num: 34, topic: 'Spherical Mirrors', q: 'How many types of spherical mirrors are there?', options: ['2', '4', '5', '3'], answer: 0, explanation: 'There are 2 types of spherical mirrors: Concave mirror and Convex mirror.' },
    { num: 35, topic: 'Spherical Mirror Terms', q: 'The distance from the pole to focus is called', options: ['Pole', 'Aperture', 'Principal Axis', 'focal length'], answer: 3, explanation: 'The distance between the Pole (P) and Principal Focus (F) is the focal length (f).' }
  ],

  // ALL 44 LEVEL II TEXTBOOK MCQs (Pages 129–134)
  level2: [
    { num: 1, topic: 'Basics of Light', q: 'Light causes the sensation of:', options: ['Vision', 'Light', 'Both (A) and (B)', 'None'], answer: 0, explanation: 'Light is a form of electromagnetic energy that causes the sensation of vision.' },
    { num: 2, topic: 'Nature of Light', q: 'Light is:', options: ['an electromagnetic radiation', 'a longitudinal wave', 'mechanical wave', 'all of the above'], answer: 0, explanation: 'Light is an electromagnetic radiation (it can even travel through empty space!).' },
    { num: 3, topic: 'Sources of Light', q: 'Which of the following is a natural luminous source of light?', options: ['Sun', 'Wood', 'Electric lamp', 'Torch'], answer: 0, explanation: 'The Sun is a natural luminous source; electric lamp and torch are artificial; wood is non-luminous.' },
    { num: 4, topic: 'Media of Light', q: 'Wood is an example of:', options: ['Translucent', 'Transparent', 'Polymer', 'Opaque'], answer: 3, explanation: 'Wood blocks light completely, making it an opaque object.' },
    { num: 5, topic: 'Non-Luminous', q: 'Which of the following is a reflector of light?', options: ['Sun', 'Star', 'Filament', 'Moon'], answer: 3, explanation: 'The Moon is non-luminous — it shines by reflecting sunlight!' },
    { num: 6, topic: 'Laws of Reflection', q: 'If the angle of incidence is 50°, then calculate the angle between the incident ray and the reflected ray:', options: ['50°', '80°', '130°', '100°'], answer: 3, explanation: 'By Law of Reflection, ∠r = ∠i = 50°. Total angle between incident and reflected rays = 50° + 50° = 100°!' },
    { num: 7, topic: 'Concave Mirror', q: 'For a concave mirror when the object is placed between the pole and the focus then the image formed will be:', options: ['Virtual', 'Real', 'Inverted', 'Diminished'], answer: 0, explanation: 'When an object is between P and F of a concave mirror, a virtual, erect, and enlarged image forms behind the mirror.' },
    { num: 8, topic: 'Laws of Reflection', q: 'A ray of light is incident perpendicular at a plane mirror. What will be the value of angle of reflection?', options: ['0°', '45°', '90°', '30°'], answer: 0, explanation: 'Perpendicular to the mirror means along the normal! So ∠i = 0°, which means ∠r = 0°!' },
    { num: 9, topic: 'Laws of Reflection', q: 'Which of the following statements is true?', options: ['The angle of incidence is twice the angle of reflection.', 'The incident ray, the reflected ray and the normal drawn at the point of incidence lie in the same plane.', 'Some types of virtual images can be caught on the screen.', 'A plane mirror forms a real image.'], answer: 1, explanation: 'That is the Second Law of Reflection! Incident ray, reflected ray, and normal all lie in the same plane.' },
    { num: 10, topic: 'Real Images', q: 'Which of the following can be used to form a real image?', options: ['Concave mirror only.', 'Plane mirror only.', 'Convex mirror only.', 'Both concave and convex mirrors'], answer: 0, explanation: 'Plane and convex mirrors only form virtual images; only a concave mirror can form a real image.' },
    { num: 11, topic: 'Plane Mirror', q: 'When an object is moved towards a plane mirror:', options: ['Image moves away from the object', 'Size of the image increases', 'Image moves closer to the object', 'Size of the image decreases'], answer: 2, explanation: 'Because u = v, moving closer to the mirror makes your image move closer to the mirror (and closer to you)!' },
    { num: 12, topic: 'Plane Mirror Numerical', q: 'David is observing his image in a plane mirror. The distance between the mirror and his image is 5 m. If he moves 1 m towards the mirror, then the distance between David and his image will be:', options: ['3 m', '5 m', '6 m', '8 m'], answer: 3, explanation: 'Initially David is 5 m from the mirror. After moving 1 m closer, he is 4 m from the mirror and his image is 4 m behind it → 4 + 4 = 8 m!' },
    { num: 13, topic: 'Shadows', q: 'Which of the following is/are not always necessary to observe a shadow?', options: ['Sun', 'Screen', 'Source of light', 'Opaque object'], answer: 0, explanation: 'You need a source of light, an opaque object, and a screen — the source does NOT have to be the Sun (a torch or bulb works too)!' },
    { num: 14, topic: 'Spherical Mirror Terms', q: 'The correct statement(s) is/are:\n(1) The radius of a sphere of which the spherical mirror is a part is called the radius of curvature.\n(2) The geometric centre of the spherical surface of a mirror is called the centre of curvature.\n(3) Principal axis is the straight line joining the pole of the mirror to its aperture.', options: ['(1)', '(2)', '(3)', 'None of the above'], answer: 0, explanation: 'Only statement (1) is correct! (2) describes the Pole, and (3) is wrong because the principal axis joins the Pole and Centre of Curvature.' },
    { num: 15, topic: 'Concave Mirror Focus', q: 'The focus of a concave mirror is a point on the _______ through which the light rays incident _______ to the principal axis pass after reflection from the mirror.', options: ['centre of curvature, perpendicular', 'principal axis, parallel', 'principal axis, perpendicular', 'aperture, parallel'], answer: 1, explanation: 'Rays parallel to the principal axis reflect and pass through the principal focus located on the principal axis!' },
    { num: 16, topic: 'Ray Rules', q: 'A ray either incident from the focus (or converging at the focus), after reflection from a spherical mirror:', options: ['becomes perpendicular to the principal axis', 'becomes parallel to the principal axis', 'becomes normal to the focus', 'passes through the centre of curvature'], answer: 1, explanation: 'Rule 2: A ray passing through (or directed toward) the focus reflects parallel to the principal axis!' },
    { num: 17, topic: 'Spherical Mirrors', q: 'A virtual image larger than the object can be produced by a', options: ['Plane Mirror', 'Concave mirror', 'Convex mirror', 'All of the above'], answer: 1, explanation: 'A concave mirror produces a virtual, magnified image when the object is placed between P and F.' },
    { num: 18, topic: 'Reflection', q: 'Change in the path of light after striking a mirror is called', options: ['reflection of light', 'Rectilinear propagation of light', 'Lateral inversion', 'Dispersion'], answer: 0, explanation: 'When light bounces off a mirror and changes direction back into the same medium, it is reflection of light.' },
    { num: 19, topic: 'Plane Mirror Numerical', q: 'Latha is observing her image in a plane mirror. The distance between the mirror and her image is 6 m. If she moves 2 m towards the mirror, then the distance between Latha and her image will be', options: ['8 m', '4 m', '10 m', '5 m'], answer: 0, explanation: 'Initially Latha is 6 m away. Moving 2 m closer makes her 4 m from the mirror, and her image 4 m behind → 4 + 4 = 8 m!' },
    { num: 20, topic: 'Mirror Uses', q: 'Which of the following are used as reflectors in torchlights?', options: ['Concave mirrors', 'Plane mirrors', 'Convex mirrors', 'Concave lens'], answer: 0, explanation: 'Concave mirrors reflect light from the bulb at their focus into a strong parallel beam!' },
    { num: 21, topic: 'Lateral Inversion', q: 'What happens during lateral inversion?', options: ['The right of the object will be on the right side of the image.', 'The left side of the object will be on the left side of the image.', 'The upper part of the object will be at the bottom of the object.', 'The right side of the object will be on the left side of the image.'], answer: 3, explanation: 'Lateral inversion flips left and right — the right side of the object appears on the left side of the image!' },
    { num: 22, topic: 'Spherical Mirrors', q: 'What is a spherical mirror?', options: ['A reflecting, elliptical surface', 'A reflecting, spherical surface', 'A reflecting, parabolic surface', 'A flat, reflecting surface'], answer: 1, explanation: 'A spherical mirror has a reflecting surface that is part of a hollow sphere.' },
    { num: 23, topic: 'Lateral Inversion', q: 'Which of the following letters will be seen without any change in a plane mirror?', options: ['S', 'T', 'L', 'P'], answer: 1, explanation: 'The letter T is vertically symmetric, so it looks identical in a plane mirror!' },
    { num: 24, topic: 'Concave Mirror', q: 'What is the nature of the image formed due to a concave mirror when the object is placed beyond centre of curvature?', options: ['Real and inverted', 'Virtual and erect', 'Real and erect', 'More than one of the above'], answer: 0, explanation: 'When the object is beyond C, a concave mirror forms a real, inverted, and diminished image between F and C.' },
    { num: 25, topic: 'Focal Length Numerical', q: 'The focal length of a convex mirror whose radius of curvature is 30 cm will be:', options: ['30 cm', '60 cm', '15 cm', '7.5 cm'], answer: 2, explanation: 'f = R / 2 = 30 cm ÷ 2 = 15 cm!' },
    { num: 26, topic: 'Spherical Mirrors', q: 'The mirror that can give an enlarged and erect image of an object is known as:', options: ['Concave Mirror', 'Convex Mirror', 'Plane Mirror', 'All of the above'], answer: 0, explanation: 'Only a concave mirror can give an enlarged, erect (and virtual) image (when object is between P and F).' },
    { num: 27, topic: 'Mirror Formula', q: 'The correct relation between the radius of curvature R and focal length f of a spherical mirror is', options: ['R = f', 'R = 2f', 'R = 3f', 'R = 4f'], answer: 1, explanation: 'Focal length is half the radius of curvature (f = R/2), which means R = 2f!' },
    { num: 28, topic: 'Plane Mirror Numerical', q: 'An object is placed at a distance of 0.25 m in front of a plane mirror. The distance between the object and image will be', options: ['0.25 m', '1.0 m', '0.5 m', '0.125 m'], answer: 2, explanation: 'Distance = u + v = 0.25 m + 0.25 m = 0.5 m!' },
    { num: 29, topic: 'Inclined Mirrors', q: 'The total number of images formed by two mirrors inclined at 120° to each other is:', options: ['2', '3', '1', '4'], answer: 0, explanation: 'N = (360° / 120°) − 1 = 3 − 1 = 2 images!' },
    { num: 30, topic: 'Convex Mirror', q: 'The image of an object placed in front of a convex mirror is formed at', options: ['the object itself', 'twice the distance of the object in front of the mirror', 'half the distance of the object in front of the mirror', 'behind the mirror'], answer: 3, explanation: 'A convex mirror always forms a virtual image behind the mirror (between P and F).' },
    { num: 31, topic: 'Lateral Inversion', q: 'Which among the given alphabets will not get laterally inverted on reflection by a plane mirror?', options: ['P', 'N', 'M', 'L'], answer: 2, explanation: 'M is symmetric left-to-right, so its mirror image looks exactly like M!' },
    { num: 32, topic: 'Laws of Reflection', q: 'The laws of reflection hold good for', options: ['plane mirror only', 'concave mirror only', 'convex mirror only', 'all mirrors irrespective of their shape'], answer: 3, explanation: 'The laws of reflection are universal — they hold true for ALL mirrors (plane, concave, and convex)!' },
    { num: 33, topic: 'Assertion & Reason', q: 'Assertion (A): For observing traffic at back, the driver mirror is a convex mirror.\nReason (R): A convex mirror has a much larger field of view than a plane mirror.', options: ['Both A and R are true & R explains A', 'Both A and R are true but R does not explain A', 'A is true but R is false', 'A is false but R is true'], answer: 0, explanation: 'Both A and R are true! Convex mirrors curve outward, giving drivers a much wider field of view of the road behind.' },
    { num: 34, topic: 'Assertion & Reason', q: 'Assertion (A): The centre of curvature is not a part of the mirror. It lies outside its reflecting surface.\nReason (R): The reflecting surface of a spherical mirror forms a part of a sphere. This sphere has a centre.', options: ['Both A and R are true & R explains A', 'Both A and R are true but R does not explain A', 'A is true but R is false', 'A is false but R is true'], answer: 0, explanation: 'Both A and R are true, and R explains why the centre of curvature lies outside the mirror surface!' },
    { num: 35, topic: 'Assertion & Reason', q: 'Assertion (A): The Moon is visible at night because it emits its own light.\nReason (R): The Moon reflects sunlight falling on it.', options: ['Both A and R are true & R explains A', 'Both A and R are true but R does not explain A', 'A is true but R is false', 'A is false but R is true'], answer: 3, explanation: 'A is FALSE and R is TRUE! The Moon does NOT emit its own light — it is non-luminous and reflects sunlight.' },
    { num: 36, topic: 'Plane Mirror Numerical', q: 'If an object is placed at a distance of 0.5 m in front of a plane mirror, the distance between the object and the image formed by the mirror will be:', options: ['2 m', '1 m', '0.5 m', '0.25 m'], answer: 1, explanation: 'Distance = 0.5 m + 0.5 m = 1 m!' },
    { num: 37, topic: 'Inclined Mirrors Numerical', q: "The number of images formed when two plane mirrors are kept at an angle 'x' is 8. Find 'x':", options: ['50°', '40°', '30°', '20°'], answer: 1, explanation: 'N = (360° / x) − 1 → 8 = (360° / x) − 1 → 360° / x = 9 → x = 360° ÷ 9 = 40°!' },
    { num: 38, topic: 'Convex Mirror', q: 'A convex mirror always produces:', options: ['an erect, real image of diminished size', 'an erect, real image of enlarged size', 'a virtual, erect image of enlarged size', 'an erect, virtual image of diminished size'], answer: 3, explanation: 'A convex mirror always forms an erect, virtual, and diminished image.' },
    { num: 39, topic: 'Concave Mirror', q: 'Identify the correct statement about a concave mirror', options: ['Focus lies in front of it and radius lies behind the mirror', 'Focus lies behind the mirror, and center of curvature lies in front of it.', 'Focal length and radius both lie in front of mirror', 'Focal length and radius both lie behind the mirror'], answer: 2, explanation: 'Because a concave mirror curves inward, both its focus F and centre of curvature C lie in front of the reflecting surface!' },
    { num: 40, topic: 'Convex Mirror', q: 'The image of an object placed in front of a convex mirror is formed', options: ['at the object itself', 'at twice the distance of the object in front of the mirror', 'at half the distance of the object in front of the mirror', 'behind the mirror'], answer: 3, explanation: 'Convex mirrors diverge rays so the virtual image always appears behind the mirror.' },
    { num: 41, topic: 'Laws of Reflection', q: 'The angle of incidence for a ray of light having zero reflection angle is', options: ['0°', '30°', '45°', '90°'], answer: 0, explanation: 'By the Law of Reflection, ∠i = ∠r. If ∠r = 0°, then ∠i = 0°!' },
    {
      num: 42,
      topic: 'Case Study • Solar Cooker',
      caseStudy: 'A solar cooker is a device which uses the sun rays to heat and cook food. It is a type of solar thermal collector. It has a concave mirror which "gathers" and traps the Sun\'s heat energy. Many solar cookers currently in use are relatively inexpensive, low-tech devices because they use no fuel and cost nothing to operate. The use of solar cookers is being promoted worldwide in order to help reduce fuel costs and air pollution.',
      q: 'Sun is a natural source of light. Choose the option which is a natural source of light:',
      options: ['moon and stars', 'stars and lightning', 'fire and stars', 'moon and tube light'],
      answer: 1,
      explanation: 'Stars and lightning are both natural luminous sources of light! (The Moon is non-luminous and a tube light is artificial.)'
    },
    {
      num: 43,
      topic: 'Case Study • Solar Cooker',
      caseStudy: 'A solar cooker has a concave mirror which gathers and focuses the Sun\'s parallel rays onto a cooking pot placed at its focus.',
      q: 'Concave mirrors are _______ mirrors which are curved _______.',
      options: ['plane, upward', 'spherical, upward', 'plane, inward', 'spherical, inward'],
      answer: 3,
      explanation: 'Concave mirrors are spherical mirrors whose reflecting surface is curved inward (like a cave)!'
    },
    {
      num: 44,
      topic: 'Case Study • Solar Cooker',
      caseStudy: 'A solar cooker relies directly on bright sunlight gathered by its concave mirror to heat and cook food.',
      q: 'In which conditions will the solar cooker be less useful?',
      options: ['in cloudy weather', 'near the poles', 'on a rainy day', 'All of these'],
      answer: 3,
      explanation: 'Cloudy weather, rainy days, and polar regions all receive weak or blocked direct sunlight, making a solar cooker much less effective!'
    }
  ]
};
