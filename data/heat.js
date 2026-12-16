// Chapter 04: Heat — Foundation Class VII Physics
// Built directly from the uploaded textbook pages (Pages 81–109)

window.HEAT_DATA = {
  id: 'heat-temperature',
  title: 'Heat & Temperature',
  subtitle: 'Scales, Thermometers, Conduction, Convection, Radiation & Thermos Flask',
  icon: '🔥',
  accent: '#ea580c',
  soft: '#ffedd5',
  badge: 'Full Textbook Edition • 67 MCQs',
  featured: true,
  description:
    'Master Celsius, Fahrenheit & Kelvin scales, clinical/lab/digital thermometers, conduction, sea & land breezes, radiation, thermos flasks, and all 67 Level I & II textbook MCQs!',

  stories: [
    {
      id: 'ht-story-1',
      title: '1. Heat, Temperature & 3 Scales',
      badge: 'Pages 81–84 • Thermal Basics',
      customSvg: `
        <svg viewBox="0 0 420 210" style="width:100%;max-height:250px;background:#fff;border-radius:12px;">
          <rect x="14" y="14" width="392" height="182" rx="12" fill="#fff7ed" stroke="#fed7aa" stroke-width="2"/>
          <text x="210" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="#9a3412">Celsius (°C) • Fahrenheit (°F) • Kelvin (K)</text>
          <!-- 3 Thermometers -->
          <g transform="translate(65,50)">
            <rect x="14" y="0" width="16" height="96" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
            <rect x="18" y="28" width="8" height="68" rx="4" fill="#ef4444"/>
            <circle cx="22" cy="100" r="12" fill="#ef4444"/>
            <text x="42" y="14" font-size="10.5" font-weight="800" fill="#dc2626">100°C</text>
            <text x="42" y="54" font-size="10.5" font-weight="800" fill="#ea580c">37°C</text>
            <text x="42" y="88" font-size="10.5" font-weight="800" fill="#0284c7">0°C</text>
            <text x="22" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="#1e293b">Celsius</text>
          </g>
          <g transform="translate(185,50)">
            <rect x="14" y="0" width="16" height="96" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
            <rect x="18" y="28" width="8" height="68" rx="4" fill="#f97316"/>
            <circle cx="22" cy="100" r="12" fill="#f97316"/>
            <text x="42" y="14" font-size="10.5" font-weight="800" fill="#dc2626">212°F</text>
            <text x="42" y="54" font-size="10.5" font-weight="800" fill="#ea580c">98.6°F</text>
            <text x="42" y="88" font-size="10.5" font-weight="800" fill="#0284c7">32°F</text>
            <text x="22" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="#1e293b">Fahrenheit</text>
          </g>
          <g transform="translate(305,50)">
            <rect x="14" y="0" width="16" height="96" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
            <rect x="18" y="28" width="8" height="68" rx="4" fill="#0284c7"/>
            <circle cx="22" cy="100" r="12" fill="#0284c7"/>
            <text x="40" y="14" font-size="10" font-weight="800" fill="#dc2626">373 K</text>
            <text x="40" y="54" font-size="10" font-weight="800" fill="#ea580c">310 K</text>
            <text x="40" y="88" font-size="10" font-weight="800" fill="#0284c7">273 K</text>
            <text x="22" y="130" text-anchor="middle" font-size="11" font-weight="800" fill="#1e293b">Kelvin (SI)</text>
          </g>
        </svg>
      `,
      caption: 'Water freezes at 0°C = 32°F = 273.15 K and boils at 100°C = 212°F = 373.15 K!',
      lead: 'Heat is energy that gives us the sensation of hotness or coldness; Temperature measures the average kinetic energy of particles!',
      points: [
        '<strong>Celsius Scale (Anders Celsius, 1742):</strong> 100 equal divisions from <strong>0°C</strong> (ice point) to <strong>100°C</strong> (steam point).',
        '<strong>Fahrenheit Scale (Daniel Fahrenheit, 1724):</strong> <strong>180 equal divisions</strong> from <strong>32°F</strong> to <strong>212°F</strong>.',
        '<strong>Kelvin Scale (Lord Kelvin, 1848):</strong> The <strong>SI unit</strong> of temperature! Lowest possible temperature is <strong>0 K (−273°C)</strong>. No degree symbol is used; 1 K rise = 1°C rise.',
        '<strong>Master Conversion Formula:</strong> <strong>T_C / 5 = (T_F − 32) / 9 = (T_K − 273.15) / 5</strong>.'
      ],
      funFact: 'At −40°, the Celsius and Fahrenheit scales read the EXACT same number: −40°C = −40°F!',
      quickCheck: {
        question: 'Quick Check: At what temperature do the Celsius and Fahrenheit scales show the exact same reading?',
        options: ['0°', '−40°', '32°', '100°'],
        correct: 1,
        explanation: 'Using F = (9/5 × −40) + 32 = −72 + 32 = −40°F! They intersect at −40°!'
      }
    },
    {
      id: 'ht-story-2',
      title: '2. Clinical, Laboratory & Digital Thermometers',
      badge: 'Pages 84–87 • Measuring Temperature',
      customSvg: `
        <svg viewBox="0 0 420 210" style="width:100%;max-height:250px;background:#fff;border-radius:12px;">
          <g transform="translate(14,14)">
            <rect width="124" height="182" rx="12" fill="#fef2f2" stroke="#fecaca" stroke-width="2"/>
            <text x="62" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">Clinical</text>
            <rect x="20" y="64" width="84" height="16" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
            <circle cx="24" cy="72" r="9" fill="#ef4444"/>
            <path d="M32 72 L40 67 L46 76 L54 72 L86 72" fill="none" stroke="#ef4444" stroke-width="3"/>
            <text x="62" y="106" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">Has a KINK!</text>
            <text x="62" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#7f1d1d">35°C – 42°C</text>
            <text x="62" y="148" text-anchor="middle" font-size="9.5" fill="#991b1b">(95°F – 110°F)</text>
            <text x="62" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">Body: 37°C / 98.6°F</text>
          </g>
          <g transform="translate(148,14)">
            <rect width="124" height="182" rx="12" fill="#eff6ff" stroke="#bfdbfe" stroke-width="2"/>
            <text x="62" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e40af">Laboratory</text>
            <rect x="55" y="42" width="14" height="72" rx="7" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
            <rect x="59" y="64" width="6" height="50" fill="#3b82f6"/>
            <circle cx="62" cy="116" r="9" fill="#3b82f6"/>
            <text x="62" y="142" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">NO Kink • Upright</text>
            <text x="62" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">−10°C to 110°C</text>
          </g>
          <g transform="translate(282,14)">
            <rect width="124" height="182" rx="12" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="2"/>
            <text x="62" y="26" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">Digital</text>
            <rect x="18" y="62" width="88" height="28" rx="8" fill="#1e293b"/>
            <rect x="30" y="68" width="54" height="16" rx="3" fill="#a7f3d0"/>
            <text x="57" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="#064e3b">98.6°F</text>
            <text x="62" y="118" text-anchor="middle" font-size="10" font-weight="800" fill="#047857">No Toxic Mercury!</text>
            <text x="62" y="140" text-anchor="middle" font-size="9.5" fill="#065f46">Uses heat sensor</text>
            <text x="62" y="158" text-anchor="middle" font-size="9.5" fill="#065f46">Beeps in ~30 sec</text>
          </g>
        </svg>
      `,
      caption: 'Thermometers work because liquids (mercury/alcohol) expand on heating — or via electronic heat sensors in digital models!',
      lead: 'Different situations call for different thermometers: clinical for humans, laboratory for science experiments, and digital for safe everyday use!',
      points: [
        '<strong>Clinical Thermometer:</strong> Range <strong>35°C to 42°C</strong> (or <strong>95°F to 110°F</strong>). Has a <strong>kink (constriction)</strong> that stops mercury from falling back before you read it!',
        '<strong>Laboratory Thermometer:</strong> Range <strong>−10°C to 110°C</strong>, has <strong>no kink</strong>. Must be held <strong>upright</strong>, bulb completely surrounded by liquid and NOT touching container walls.',
        '<strong>Digital Thermometer:</strong> Safe, mercury-free (since mercury is toxic!), uses a heat sensor and beeps when ready (~30 seconds).'
      ],
      funFact: 'Never wash a clinical thermometer in boiling water (100°C) — its max scale is 42°C, so expanding mercury would shatter the glass!',
      quickCheck: {
        question: 'Quick Check: Why can a laboratory thermometer NOT be used comfortably to measure human body temperature?',
        options: ['It has no mercury', 'It has no kink, so mercury drops immediately when taken out', 'It only goes up to 30°C', 'It uses a battery'],
        correct: 1,
        explanation: 'Without a constriction (kink), the mercury level falls as soon as the lab thermometer leaves your mouth!'
      }
    },
    {
      id: 'ht-story-3',
      title: '3. Units of Heat & Conduction in Solids',
      badge: 'Pages 87–90 • Mode 1: Conduction',
      customSvg: `
        <svg viewBox="0 0 420 210" style="width:100%;max-height:250px;background:#fff;border-radius:12px;">
          <rect x="14" y="14" width="392" height="182" rx="12" fill="#fffbeb" stroke="#fde68a" stroke-width="2"/>
          <text x="210" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">Conduction: Particle-to-Particle in Solids</text>
          <!-- Candle -->
          <rect x="48" y="128" width="24" height="46" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
          <path d="M60 94 Q72 114 60 128 Q48 114 60 94 Z" fill="#f97316"/>
          <path d="M60 104 Q66 116 60 126 Q54 116 60 104 Z" fill="#fde047"/>
          <!-- Metal Rod -->
          <rect x="52" y="76" width="290" height="18" rx="6" fill="url(#rodGrad)" stroke="#475569" stroke-width="2"/>
          <defs>
            <linearGradient id="rodGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#ef4444"/>
              <stop offset="50%" stop-color="#f59e0b"/>
              <stop offset="100%" stop-color="#94a3b8"/>
            </linearGradient>
          </defs>
          <!-- Wax Pins -->
          <line x1="115" y1="94" x2="115" y2="122" stroke="#dc2626" stroke-width="3"/><text x="115" y="136" text-anchor="middle" font-size="10" font-weight="800" fill="#dc2626">P (1st!)</text>
          <line x1="180" y1="94" x2="180" y2="122" stroke="#ea580c" stroke-width="3"/><text x="180" y="136" text-anchor="middle" font-size="10" font-weight="800" fill="#ea580c">Q</text>
          <line x1="245" y1="94" x2="245" y2="122" stroke="#64748b" stroke-width="3"/><text x="245" y="136" text-anchor="middle" font-size="10" font-weight="800" fill="#475569">R</text>
          <line x1="310" y1="94" x2="310" y2="122" stroke="#64748b" stroke-width="3"/><text x="310" y="136" text-anchor="middle" font-size="10" font-weight="800" fill="#475569">S</text>
          <text x="210" y="176" text-anchor="middle" font-size="11.5" font-weight="800" fill="#78350f">1 calorie = 4.2 J  •  1 kilocalorie = 4200 J</text>
        </svg>
      `,
      caption: 'Heat conducts from hot end to cold end without particles leaving their fixed spots — so pin P drops first!',
      lead: 'Touch a metal spoon in hot soup and it burns your fingers — that is Conduction at work!',
      points: [
        '<strong>Units of Heat:</strong> SI unit is <strong>Joule (J)</strong>. Everyday/food unit is <strong>calorie</strong>: <strong>1 cal = 4.186 J ≈ 4.2 J</strong>; <strong>1 kcal = 1000 cal ≈ 4200 J</strong>.',
        '<strong>Conduction:</strong> Heat passes particle-to-particle in <strong>solids</strong> (bodies must be in contact at different temperatures; impossible in vacuum).',
        '<strong>Good Conductors:</strong> Metals (due to free electrons!) — <strong>Silver</strong> is the best, followed by <strong>Copper, Aluminium, Gold</strong>; among non-metals, <strong>Graphite</strong> conducts well.',
        '<strong>Bad Conductors (Insulators):</strong> Wood, glass, plastic, rubber, <strong>all liquids except mercury</strong>, and <strong>all gases</strong>. Woollen clothes keep us warm by trapping insulating air!'
      ],
      funFact: 'Stainless steel pans often have copper bottoms because copper conducts heat much faster than stainless steel!',
      quickCheck: {
        question: 'Quick Check: One calorie of heat energy is approximately equal to how many Joules?',
        options: ['0.42 J', '4.2 J', '420 J', '4200 J'],
        correct: 1,
        explanation: '1 calorie = 4.186 J ≈ 4.2 J (and 1 kilocalorie ≈ 4200 J)!'
      }
    },
    {
      id: 'ht-story-4',
      title: '4. Convection, Sea Breeze & Land Breeze',
      badge: 'Pages 91–93 • Mode 2: Convection',
      customSvg: `
        <svg viewBox="0 0 420 210" style="width:100%;max-height:250px;background:#fff;border-radius:12px;">
          <g transform="translate(12,14)">
            <rect width="192" height="182" rx="12" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2"/>
            <text x="96" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">☀️ Sea Breeze (Day)</text>
            <rect x="8" y="132" width="90" height="40" rx="6" fill="#fbbf24"/>
            <rect x="98" y="132" width="86" height="40" rx="6" fill="#0284c7"/>
            <text x="53" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="#78350f">HOT LAND</text>
            <text x="141" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fff">COOL SEA</text>
            <path d="M52 126 Q52 56 140 62" fill="none" stroke="#ef4444" stroke-width="3"/>
            <path d="M140 124 L62 124" fill="none" stroke="#0284c7" stroke-width="3.5"/>
            <polygon points="62,118 50,124 62,130" fill="#0284c7"/>
            <text x="96" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Warm air rises</text>
            <text x="108" y="114" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369a1">Cool Sea → Land</text>
          </g>
          <g transform="translate(216,14)">
            <rect width="192" height="182" rx="12" fill="#1e293b" stroke="#475569" stroke-width="2"/>
            <text x="96" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#fde047">🌙 Land Breeze (Night)</text>
            <rect x="8" y="132" width="90" height="40" rx="6" fill="#64748b"/>
            <rect x="98" y="132" width="86" height="40" rx="6" fill="#0369a1"/>
            <text x="53" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="#e2e8f0">COOL LAND</text>
            <text x="141" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="#fde68a">WARM SEA</text>
            <path d="M140 126 Q140 56 54 62" fill="none" stroke="#fb923c" stroke-width="3"/>
            <path d="M54 124 L132 124" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
            <polygon points="132,118 144,124 132,130" fill="#38bdf8"/>
            <text x="96" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fb923c">Warm sea air rises</text>
            <text x="96" y="114" text-anchor="middle" font-size="9.5" font-weight="800" fill="#38bdf8">Cool Land → Sea</text>
          </g>
        </svg>
      `,
      caption: 'Unequal heating of land and water creates giant coastal convection currents: Sea Breeze by day, Land Breeze by night!',
      lead: 'Liquids and gases are poor conductors, so they transfer heat by Convection — the actual movement of heated particles!',
      points: [
        '<strong>How Convection Works:</strong> Warm fluid becomes <strong>less dense (lighter) and rises</strong> upward; cooler, heavier fluid sinks to replace it — forming a <strong>convection current</strong>.',
        '<strong>Where It Happens:</strong> Only in <strong>liquids and gases</strong> (NOT in solids, and NOT in vacuum!).',
        '<strong>Sea Breeze (Daytime):</strong> Land heats faster than sea → warm air over land rises → cool air blows from <strong>Sea → Land</strong>.',
        '<strong>Land Breeze (Nighttime):</strong> Land cools faster than sea → warm air over sea rises → cool air blows from <strong>Land → Sea</strong>.'
      ],
      funFact: 'Air conditioners are installed high on walls so cool, heavy air sinks down while warm air rises up to get cooled!',
      quickCheck: {
        question: 'Quick Check: Why does heated air rise upward in a convection current?',
        options: ['It becomes denser', 'It becomes lighter (less dense)', 'It conducts heat faster', 'Gravity pushes it up'],
        correct: 1,
        explanation: 'When air is heated, it expands and becomes less dense (lighter), so it rises upward!'
      }
    },
    {
      id: 'ht-story-5',
      title: '5. Radiation & Smart Everyday Design',
      badge: 'Pages 93–94 • Mode 3: Radiation',
      customSvg: `
        <svg viewBox="0 0 420 210" style="width:100%;max-height:250px;background:#fff;border-radius:12px;">
          <rect x="14" y="14" width="392" height="182" rx="12" fill="#fdf2f8" stroke="#fbcfe8" stroke-width="2"/>
          <text x="210" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="#9d174d">Radiation: Fastest Mode • Needs NO Medium!</text>
          <circle cx="72" cy="108" r="30" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/>
          <text x="72" y="113" text-anchor="middle" font-size="12" font-weight="800" fill="#78350f">SUN</text>
          <line x1="112" y1="88" x2="210" y2="88" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 4"/>
          <line x1="112" y1="108" x2="210" y2="108" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 4"/>
          <line x1="112" y1="128" x2="210" y2="128" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 4"/>
          <text x="160" y="76" text-anchor="middle" font-size="10" font-weight="800" fill="#be123c">3 × 10⁸ m/s (Vacuum!)</text>
          <rect x="224" y="54" width="166" height="52" rx="10" fill="#1e293b"/>
          <text x="307" y="76" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">⬛ Dull Black Surface</text>
          <text x="307" y="94" text-anchor="middle" font-size="9.5" fill="#cbd5e1">Best Absorber & Radiator</text>
          <rect x="224" y="118" width="166" height="52" rx="10" fill="#fff" stroke="#94a3b8" stroke-width="2"/>
          <text x="307" y="140" text-anchor="middle" font-size="11" font-weight="800" fill="#1e293b">⬜ White / Shiny Surface</text>
          <text x="307" y="158" text-anchor="middle" font-size="9.5" fill="#475569">Best Reflector • Poor Radiator</text>
        </svg>
      `,
      caption: 'Thermal radiation travels through empty space at the speed of light — black surfaces absorb it fast while white/shiny ones reflect it!',
      lead: 'Radiation is the fastest mode of heat transfer — it needs NO medium and is how the Sun warms our planet across empty space!',
      points: [
        '<strong>Properties of Radiation:</strong> Travels in <strong>straight lines</strong> in all directions at the speed of light (<strong>3 × 10⁸ m/s</strong>), even through <strong>vacuum</strong>, without heating the air in between!',
        '<strong>Black vs White/Shiny:</strong> <strong>Dull black</strong> surfaces are the best absorbers & radiators; <strong>white & shiny</strong> surfaces are the best reflectors & poor radiators.',
        '<strong>Smart Designs:</strong> (1) <strong>Cooking pots</strong> have black bottoms (absorb heat fast) and shiny sides (don’t lose heat!). (2) <strong>Factory roofs</strong> are painted white/aluminium. (3) <strong>Dark clothes</strong> in winter, <strong>light clothes</strong> in summer!'
      ],
      funFact: 'Bread is roasted inside an electric toaster mainly by thermal RADIATION from the glowing nichrome wires!',
      quickCheck: {
        question: 'Quick Check: Which mode of heat transfer is the FASTEST and can travel through vacuum?',
        options: ['Conduction', 'Convection', 'Radiation', 'All have the same speed'],
        correct: 2,
        explanation: 'Radiation travels as electromagnetic waves at 3 × 10⁸ m/s and needs no medium — it works even in vacuum!'
      }
    },
    {
      id: 'ht-story-6',
      title: '6. Thermos Flask & Change of State',
      badge: 'Pages 95–96 • Blocking All 3 Modes',
      customSvg: `
        <svg viewBox="0 0 420 210" style="width:100%;max-height:250px;background:#fff;border-radius:12px;">
          <!-- Thermos Flask -->
          <g transform="translate(14,14)">
            <rect width="192" height="182" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
            <text x="96" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">Thermos (Vacuum) Flask</text>
            <rect x="74" y="34" width="44" height="16" rx="4" fill="#d97706"/>
            <rect x="54" y="50" width="84" height="106" rx="12" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/>
            <rect x="64" y="56" width="64" height="94" rx="8" fill="#fef3c7" stroke="#94a3b8" stroke-width="2"/>
            <rect x="70" y="76" width="52" height="68" rx="4" fill="#ef4444" opacity="0.8"/>
            <text x="96" y="114" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">HOT TEA</text>
            <text x="96" y="172" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e40af">Vacuum + Silver + Cork!</text>
          </g>
          <!-- States of Matter -->
          <g transform="translate(216,14)">
            <rect width="192" height="182" rx="12" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"/>
            <text x="96" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">Change of State</text>
            <rect x="16" y="64" width="46" height="34" rx="8" fill="#38bdf8"/><text x="39" y="85" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">SOLID</text>
            <rect x="74" y="64" width="46" height="34" rx="8" fill="#0284c7"/><text x="97" y="85" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">LIQUID</text>
            <rect x="132" y="64" width="46" height="34" rx="8" fill="#6366f1"/><text x="155" y="85" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">GAS</text>
            <text x="96" y="52" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">Heat Absorbed → (Melt / Boil)</text>
            <text x="96" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0284c7">← Heat Released (Condense / Freeze)</text>
            <text x="96" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">Solid ↔ Gas: Sublimation / Deposition</text>
            <text x="96" y="170" text-anchor="middle" font-size="9" fill="#065f46">At boiling point, temp stays constant!</text>
          </g>
        </svg>
      `,
      caption: 'A thermos flask defeats ALL 3 modes of heat transfer; adding or removing heat drives changes of state!',
      lead: 'How does a thermos flask keep soup piping hot or water ice-cold for hours? By blocking Conduction, Convection, AND Radiation all at once!',
      points: [
        '<strong>Blocking Conduction:</strong> Plastic/cork stopper on top + insulated support at bottom + vacuum walls.',
        '<strong>Blocking Convection:</strong> <strong>Vacuum</strong> between the double glass walls (no air molecules can circulate!).',
        '<strong>Blocking Radiation:</strong> <strong>Silvered (shiny) surfaces</strong> reflect heat radiation right back inside.',
        '<strong>Change of State:</strong> Heating causes <strong>Melting</strong> (solid→liquid), <strong>Evaporation/Boiling</strong> (liquid→gas), and <strong>Sublimation</strong> (solid→gas). While water boils at 100°C, its temperature stays flat as liquid turns into gas!'
      ],
      funFact: 'When a liquid boils into a gas at its boiling point, the spacing between molecules increases dramatically while temperature stays constant!',
      quickCheck: {
        question: 'Quick Check: In a thermos flask, what does the VACUUM between the double glass walls prevent?',
        options: ['Radiation only', 'Conduction and Convection', 'Evaporation only', 'Nothing'],
        correct: 1,
        explanation: 'Both Conduction and Convection require a medium! Vacuum removes air, blocking both (while silvered walls block Radiation).'
      }
    }
  ],

  // ALL 36 LEVEL I TEXTBOOK MCQs (Pages 97–101)
  level1: [
    { num: 1, topic: 'Temperature Scales', q: 'The value of 293 K in Celsius scale is:', options: ['566°C', '293°C', '20°C', '496°C'], answer: 2, explanation: '°C = K − 273 = 293 − 273 = 20°C!' },
    { num: 2, topic: 'Temperature Scales', q: 'Which of the following temperatures is highest?', options: ['100 K', '−20°C', '−23°C', '−13°F'], answer: 1, explanation: 'Convert all to °C: 100 K = −173°C; −13°F = (−13−32)×5/9 = −25°C. So −20°C is the highest!' },
    { num: 3, topic: 'Human Body Temp', q: 'The normal temperature of the human body is:', options: ['37°C', '38°C', '35°C', '98.4°C'], answer: 0, explanation: 'Normal human body temperature is 37°C (or 98.6°F, NOT 98.4°C!).' },
    { num: 4, topic: 'Fahrenheit Scale', q: 'Fahrenheit scale divides the two fixed points into:', options: ['180 parts', '212 parts', '100 parts', '32 parts'], answer: 0, explanation: 'Between 32°F (ice point) and 212°F (steam point), there are 212 − 32 = 180 equal divisions!' },
    { num: 5, topic: 'Conversion Numerical', q: 'The value of 302°F in Celsius scale is:', options: ['150°C', '160°C', '140°C', '170°C'], answer: 0, explanation: '°C = (302 − 32) × 5/9 = 270 × 5/9 = 30 × 5 = 150°C!' },
    { num: 6, topic: 'Temperature Scales', q: 'At what temperature is the reading on the Celsius scale equal to the Fahrenheit scale?', options: ['−40°', '320°', '420°', '350°'], answer: 0, explanation: '−40°C = −40°F — the unique point where both scales meet!' },
    { num: 7, topic: 'Temperature Scales', q: 'The value of 32°F in centigrade (Celsius) scale is:', options: ['0°C', '10°C', '20°C', '30°C'], answer: 0, explanation: '32°F is the freezing point of water, which equals 0°C!' },
    { num: 8, topic: 'Heat & Temp', q: 'Heat is closely related with:', options: ['Liquid', 'Pressure', 'Temperature', 'Force'], answer: 2, explanation: 'Heat energy flow directly causes changes in temperature.' },
    { num: 9, topic: 'Conversion Numerical', q: 'The value of 55°C in Kelvin scale is:', options: ['328 K', '132 K', '133 K', '134 K'], answer: 0, explanation: 'K = °C + 273 = 55 + 273 = 328 K!' },
    { num: 10, topic: 'Definitions', q: 'The measure of degree of hotness or coldness of a body is called:', options: ['heat energy', 'celsius', 'kelvin', 'temperature'], answer: 3, explanation: 'Temperature measures how hot or cold an object is.' },
    { num: 11, topic: 'Heat Transfer', q: 'When in thermal contact, the quantity of heat lost by the hotter body is _____ the amount of heat gained by the colder body.', options: ['equal to', 'greater than', 'less than', 'cannot say'], answer: 0, explanation: 'By conservation of energy (principle of calorimetry), heat lost by hot body = heat gained by cold body!' },
    { num: 12, topic: 'Units of Heat', q: '1 calorie equals:', options: ['4.2 J', '0.42 J', '420 J', '4200 J'], answer: 0, explanation: '1 calorie = 4.186 J ≈ 4.2 J!' },
    { num: 13, topic: 'Conduction', q: 'Water can be heated in a cup of paper because:', options: ['Paper is a good conductor of heat', 'Paper has high specific heat', 'Paper is thin', 'Paper is a good radiator of heat'], answer: 2, explanation: 'Because the paper is thin, heat passes quickly to the water inside before the paper can reach its ignition temperature!' },
    { num: 14, topic: 'Conduction', q: 'Conduction is possible:', options: ['when the bodies are apart from each other', 'when the bodies have same temperature and in thermal contact', 'when they have different temperatures maintaining distance between them', 'bodies should be in contact and should have different temperatures'], answer: 3, explanation: 'Conduction requires direct/indirect physical contact AND a temperature difference!' },
    { num: 15, topic: 'Insulators', q: 'It is easier to drink hot tea from a porcelain mug than from a steel tumbler as:', options: ['the porcelain mug has a handle', 'porcelain is a heat insulator', 'the tea will cool faster in the steel tumbler', 'All the above'], answer: 1, explanation: 'Porcelain is a poor conductor (insulator) of heat, so its rim does not burn your lips like steel does!' },
    { num: 16, topic: 'Conduction', q: 'Conduction cannot take place in:', options: ['copper', 'iron', 'aluminium', 'vacuum'], answer: 3, explanation: 'Conduction needs particles of a medium; there are no particles in a vacuum!' },
    { num: 17, topic: 'Radiation', q: 'The heat energy emitted by the Sun reaches the Earth through:', options: ['conduction', 'convection', 'radiation', 'none of these'], answer: 2, explanation: 'Space is a vacuum, so solar heat reaches Earth by radiation!' },
    { num: 18, topic: 'Insulators', q: 'Ice blocks are covered with sawdust because:', options: ['sawdust lowers the temperature of the ice', 'the sawdust, together with the air trapped within it, acts as a heat insulator and prevents outside heat from melting the ice', 'the sawdust absorbs excess water from the ice', 'None of these'], answer: 1, explanation: 'Sawdust and trapped air are poor conductors of heat, keeping external heat away from the ice!' },
    { num: 19, topic: 'Convection', q: 'Air conditioners are placed high up on walls so that:', options: ['they create less noise', 'cold air from them comes down and cools the room while hot air rises up', 'they are out of the way', 'all of the above'], answer: 1, explanation: 'Cool heavy air sinks and warm light air rises, setting up a room-cooling convection current!' },
    { num: 20, topic: 'Convection', q: 'Land and sea breezes are based on:', options: ['the phenomenon of conduction of heat', 'the phenomenon of convection of heat', 'the phenomenon of absorption and radiation of heat', 'all of the above'], answer: 1, explanation: 'Land and sea breezes are natural convection currents caused by unequal heating of land and water.' },
    { num: 21, topic: 'Thermos Flask', q: 'In a thermos flask, air between the two glass layers is removed and sealed to minimize heat transfer by:', options: ['conduction, convection and radiation', 'radiation and conduction', 'conduction and convection', 'convection and radiation'], answer: 2, explanation: 'Removing air creates a vacuum, which blocks both conduction and convection!' },
    { num: 22, topic: 'Thermal Expansion', q: 'A copper disc with a central hole is heated; the diameter of the hole:', options: ['increases', 'decreases', 'first decreases then increases', 'first increases then decreases'], answer: 0, explanation: 'When a metal ring or disc with a hole is heated, it expands outward uniformly — so the hole diameter INCREASES!' },
    { num: 23, topic: 'Thermal Expansion', q: 'Thermal expansion due to heating at equal temperature will be least:', options: ['in solid', 'in liquid', 'in gas', 'equal in all'], answer: 0, explanation: 'Solids have tightly bound particles, so they expand the least (gases expand the most).' },
    { num: 24, topic: 'Heat Transfer', q: 'Heat is transferred by all three modes (conduction, convection and radiation) in a:', options: ['electric heater', 'steam condenser', 'melting ice', 'boiler'], answer: 3, explanation: 'A boiler uses conduction through metal walls, convection in boiling water, and radiation from the furnace!' },
    { num: 25, topic: 'Radiation', q: 'Bread is roasted in a toaster by:', options: ['conduction', 'convection', 'radiation', 'insulation'], answer: 2, explanation: 'Glowing heating coils toast bread directly by thermal radiation!' },
    { num: 26, topic: 'Heat Transfer', q: 'The fastest mode of transfer of heat is:', options: ['conduction', 'convection', 'radiation', 'all the three'], answer: 2, explanation: 'Radiation travels at the speed of light (3 × 10⁸ m/s) — far faster than conduction or convection!' },
    { num: 27, topic: 'Thermos Flask', q: 'In a thermos flask, the vacuum between its walls reduces heat loss by:', options: ['conduction', 'convection', 'radiation', 'conduction and convection both'], answer: 3, explanation: 'Vacuum eliminates the medium needed for both conduction and convection.' },
    { num: 28, topic: 'Radiation', q: 'Dark coloured clothes are preferred during:', options: ['winter', 'day', 'night', 'summer'], answer: 0, explanation: 'Dark colours absorb more heat radiation, keeping us cozy in winter!' },
    { num: 29, topic: 'Convection', q: 'Heated air rises because:', options: ['It becomes denser', 'It becomes lighter', 'It conducts heat faster', 'It reflects heat'], answer: 1, explanation: 'Heating makes air expand and become less dense (lighter), so it rises.' },
    { num: 30, topic: 'Kinetic Energy', q: 'When temperature increases, the kinetic energy of particles:', options: ['Increases', 'Decreases', 'Remains same', 'Becomes zero'], answer: 0, explanation: 'Higher temperature means particles move and vibrate faster — higher kinetic energy!' },
    { num: 31, topic: 'Radiation', q: 'Which of the following statements are correct about pots?\n(i) Black pots are used for cooking because they increase the rate of cooking.\n(ii) Silver pots are used for keeping food warm because they decrease the rate of heat dissipation.\n(iii) Pots are made of clay to increase the rate of cooking.', options: ['(i) and (ii) only', '(i) and (iii) only', '(ii) and (iii) only', '(i), (ii) and (iii)'], answer: 0, explanation: '(i) and (ii) are correct! Clay is an insulator, so (iii) is false.' },
    {
      num: 32, topic: 'Thermal Expansion',
      diagramSvg: `<svg viewBox="0 0 340 120" style="width:100%;max-width:340px;"><rect x="40" y="16" width="12" height="72" fill="#ef4444"/><rect x="52" y="16" width="12" height="72" fill="#3b82f6"/><text x="46" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">X</text><text x="58" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">Y</text><text x="150" y="58" text-anchor="middle" font-size="12" font-weight="800" fill="#ea580c">Heated →</text><path d="M235 20 Q275 56 235 92" fill="none" stroke="#ef4444" stroke-width="8"/><path d="M230 24 Q264 56 230 88" fill="none" stroke="#3b82f6" stroke-width="7"/><text x="275" y="58" font-size="11" font-weight="800" fill="#dc2626">X (outer)</text><text x="208" y="58" font-size="11" font-weight="800" fill="#2563eb">Y (inner)</text></svg>`,
      q: 'Aparna heated a bi-metallic strip (metals X and Y) and observed it curved with X on the outer side and Y on the inner side. What conclusion fits best?',
      options: ['Metal X is a better conductor of heat than metal Y.', 'Metal X is a poorer conductor of heat than metal Y.', 'Metal X is of better quality than metal Y.', 'Metal X is more flexible than metal Y.'],
      answer: 0,
      explanation: 'Metal X expanded more rapidly (forming the longer outer curve), indicating X absorbed/conducted heat faster than Y!'
    },
    { num: 33, topic: 'Conduction • NSO-2019', q: 'Ishan wrapped rods X and Y in paper and heated them over a candle. The paper around rod Y did NOT burn, whereas the paper around rod X caught fire. Why?', options: ['Candle, in case of rod Y, is nearer to the paper', 'Rod X being a bad conductor of heat, takes away all the heat', 'Rod Y being a good conductor of heat, conducts away the heat given to the paper', 'None of these'], answer: 2, explanation: 'Rod Y is a good conductor (metal) that quickly pulls heat away from the paper, keeping it below its burning temperature!' },
    { num: 34, topic: 'Convection • NSTSE-2014', q: 'Which of the following is the cause for sea and land breezes?', options: ['Convection', 'Radiation', 'Conduction', 'Both (A) and (C)'], answer: 0, explanation: 'Sea and land breezes are caused by convection currents in coastal air!' },
    { num: 35, topic: 'Radiation', q: 'Which statement about heat radiation is true?', options: ['No medium is involved', 'No transfer of heat energy', 'Vacuum can prevent heat radiation', 'All of the above'], answer: 0, explanation: 'Heat radiation needs no medium and easily travels through vacuum!' },
    { num: 36, topic: 'Modes of Heat Transfer', q: 'Which option is correct for Conduction, Convection, and Radiation of heat through substances in different media?', options: ['No medium is required, Solids only, Liquids and gases', 'Liquids and gases, No medium is required, Solids only', 'Solids only, Liquids and gases, No medium is required', 'Solids only, No medium is required, Liquids and gases'], answer: 2, explanation: 'Conduction → Solids; Convection → Liquids and gases; Radiation → No medium required!' }
  ],

  // ALL 31 LEVEL II TEXTBOOK MCQs (Pages 101–108)
  level2: [
    { num: 1, topic: 'Temperature Change Numerical', q: 'During the daytime, the atmospheric temperature rises by 18°F. What is the corresponding rise on the Celsius scale?', options: ['10°C', '12°C', '14°C', '16°C'], answer: 0, explanation: 'ΔC = (5/9) × ΔF = (5/9) × 18 = 10°C!' },
    { num: 2, topic: 'Thermal Equilibrium', q: 'When one litre of water at 30°C is mixed with one litre of water at 50°C, the temperature of the mixture will be:', options: ['between 30°C and 50°C', '80°C', 'between 50°C and 80°C', '20°C'], answer: 0, explanation: 'Heat flows from the hotter water to the cooler water until they settle in between (at 40°C)!' },
    {
      num: 3, topic: 'Boiling Graph',
      diagramSvg: `<svg viewBox="0 0 360 110" style="width:100%;max-width:360px;"><g transform="translate(8,8)"><rect width="80" height="90" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="40" y="16" text-anchor="middle" font-size="10" font-weight="800">A</text><polyline points="14,76 42,30 72,30" fill="none" stroke="#4f46e5" stroke-width="3"/></g><g transform="translate(96,8)"><rect width="80" height="90" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="40" y="16" text-anchor="middle" font-size="10" font-weight="800">B</text><line x1="14" y1="78" x2="70" y2="26" stroke="#4f46e5" stroke-width="3"/></g><g transform="translate(184,8)"><rect width="80" height="90" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="40" y="16" text-anchor="middle" font-size="10" font-weight="800">C</text><line x1="14" y1="26" x2="70" y2="78" stroke="#4f46e5" stroke-width="3"/></g><g transform="translate(272,8)"><rect width="80" height="90" rx="8" fill="#f8fafc" stroke="#cbd5e1"/><text x="40" y="16" text-anchor="middle" font-size="10" font-weight="800">D</text><polyline points="14,28 34,74 54,74 72,28" fill="none" stroke="#4f46e5" stroke-width="3"/></g></svg>`,
      q: 'A pot full of water is put to boil on the stove. Which graph shows the correct change in temperature over time?',
      options: ['Graph A (rises then stays flat at boiling point)', 'Graph B (rises continuously)', 'Graph C (drops continuously)', 'Graph D (drops, flat, then rises)'],
      answer: 0,
      explanation: 'Water warms up to 100°C and then its temperature stays constant (flat horizontal line) while boiling!'
    },
    { num: 4, topic: 'Radiation Experiment', q: 'Rohan leaves 3 thermometers in the Sun for 30 minutes: (1) uncovered, (2) bulb covered by a Black object, (3) bulb covered by a White object. Which statement is true?', options: ['Thermometer 1 reads the same as thermometer 3', 'Thermometer 1 shows a higher temperature than thermometer 3', 'Thermometer 2 shows a higher temperature than thermometer 3', 'Thermometer 1 reads the same as thermometer 2'], answer: 2, explanation: 'Black absorbs much more solar radiation than white, so Thermometer 2 (black) reaches a higher temperature than Thermometer 3 (white)!' },
    { num: 5, topic: 'Insulators Data Table', q: 'Deepak tested 4 insulated boxes with 20 ice cubes each. Melting times: Thermocol (3 h 10 min), Ice paper (2 h 05 min), Sand (30 min), Sawdust (1 h 15 min). Which box should he choose to carry ice 120 km?', options: ['Container with thermocol (3 h 10 min)', 'Container with ice paper (2 h 05 min)', 'Container with sand (30 min)', 'Container with sawdust (1 h 15 min)'], answer: 0, explanation: 'Thermocol kept the ice frozen the longest (3 h 10 min), making it the best insulator!' },
    { num: 6, topic: 'Assertion & Reason', q: 'Assertion (A): A clinical thermometer cannot be used to measure the temperature of boiling water.\nReason (R): Its range is only from 35°C to 42°C.', options: ['Both A and R are true, and R is the correct explanation of A', 'Both A and R are true, but R is not the correct explanation of A', 'A is true but R is false', 'A is false but R is true'], answer: 0, explanation: 'Both A and R are true! Boiling water is 100°C, far above a clinical thermometer’s 42°C maximum.' },
    { num: 7, topic: 'Assertion & Reason', q: 'Assertion (A): The Celsius and Kelvin scales have equal-sized divisions.\nReason (R): A change of 1°C equals a change of 1 K.', options: ['Both A and R are true, and R is the correct explanation of A', 'Both A and R are true, but R is not the correct explanation of A', 'A is true but R is false', 'A is false but R is true'], answer: 0, explanation: 'Both A and R are true! Both scales have 100 divisions between freezing and boiling of water, so Δ1°C = Δ1 K.' },
    { num: 8, topic: 'Assertion & Reason', q: 'Assertion (A): −40°C is equal to −40°F.\nReason (R): The Celsius and Fahrenheit scales intersect at one point.', options: ['Both A and R are true, and R is the correct explanation of A', 'Both A and R are true, but R is not the correct explanation of A', 'A is true but R is false', 'A is false but R is true'], answer: 0, explanation: 'Both A and R are true! Two linear scales with different slopes intersect at exactly one point: −40°.' },
    { num: 9, topic: 'Assertion & Reason', q: 'Assertion (A): A laboratory thermometer cannot be used to measure human body temperature.\nReason (R): It does not have a constriction and has a large temperature range.', options: ['Both A and R are true, and R is the correct explanation of A', 'Both A and R are true, but R is not the correct explanation of A', 'A is true but R is false', 'A is false but R is true'], answer: 0, explanation: 'Both A and R are true! Without a kink (constriction), the reading falls as soon as it is removed from the body.' },
    { num: 10, topic: 'Change of State', q: 'Two blocks of ice when pressed together join to form one block. This happens because:', options: ['Melting point rises with pressure', 'Melting point falls with pressure', 'Heat is absorbed from outside', 'Heat is rejected to outside'], answer: 1, explanation: 'Pressure lowers the melting point of ice (regelation) so the contact layer melts, then refreezes when pressure is released!' },
    { num: 11, topic: 'Change of State', q: 'Which of the following increases when a liquid becomes a gas at its boiling point?', options: ['The average kinetic energy of the molecules', 'The molecular size', 'The molecular spacing', 'The total number of molecules'], answer: 2, explanation: 'At the boiling point, temperature (average kinetic energy) stays constant, while molecules spread far apart — increasing molecular spacing!' },
    { num: 12, topic: 'States of Matter', q: 'Which statement describes the motion and arrangement of molecules in a gas?', options: ['Molecules move randomly within an ordered arrangement', 'Molecules move randomly within a random arrangement', 'Molecules vibrate about a fixed position within an ordered arrangement', 'Molecules vibrate about a fixed position within a random arrangement'], answer: 1, explanation: 'Gas molecules have no fixed order and zoom around randomly in all directions!' },
    { num: 13, topic: 'Thermal Expansion', q: 'In the ball-and-ring experiment, an unheated metal ball passes easily through a metal ring, but after heating the ball cannot pass through. This shows that heat causes solids to change their:', options: ['Sizes', 'States', 'Shape', 'Composition'], answer: 0, explanation: 'Heating makes the solid metal ball expand, increasing its size so it no longer fits through the ring!' },
    { num: 14, topic: 'Conduction', q: 'A paper wrapped around an iron rod does not burn over a candle flame, whereas paper wrapped around a wooden rod catches fire. Why?', options: ['Candle in case of iron rod is near to the paper', 'Wood being an insulator takes away all the heat', 'Iron being a good conductor, conducts heat away', 'Paper in first case is thicker'], answer: 2, explanation: 'Iron conducts heat away from the paper quickly, preventing it from reaching its ignition temperature!' },
    { num: 15, topic: 'Assertion & Reason', q: 'Assertion (A): Heat is a form of energy.\nReason (R): Heat causes a rise in temperature only in solids.', options: ['Both A and R are true, and R is the correct explanation of A', 'Both A and R are true, but R is not the correct explanation of A', 'A is true but R is false', 'A is false but R is true'], answer: 2, explanation: 'A is TRUE, but R is FALSE! Heat causes a rise in temperature in solids, liquids, AND gases!' },
    { num: 16, topic: 'Conductors', q: 'Four boxes made of different materials are left under the sun for half an hour. Which box will feel the hottest?', options: ['Iron', 'Wood', 'Glass', 'Plastic'], answer: 0, explanation: 'Iron is a metal (good conductor), so it absorbs and transfers heat quickly!' },
    { num: 17, topic: 'Convection', q: 'In convection mode of transfer of heat:', options: ['medium particles do not move', 'medium particles move', 'medium plays no role', 'medium particles vibrate without leaving their position'], answer: 1, explanation: 'Convection is heat transfer by the actual movement of medium particles (liquids & gases).' },
    {
      num: 18, topic: 'Conduction Experiment',
      diagramSvg: `<svg viewBox="0 0 340 100" style="width:100%;max-width:340px;"><rect x="30" y="24" width="270" height="12" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2"/><path d="M56 54 Q64 68 56 80 Q48 68 56 54 Z" fill="#f97316"/><line x1="60" y1="36" x2="60" y2="54" stroke="#dc2626" stroke-width="3"/><text x="60" y="94" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">P</text><line x1="130" y1="36" x2="130" y2="54" stroke="#475569" stroke-width="3"/><text x="130" y="72" text-anchor="middle" font-size="11" font-weight="800">Q</text><line x1="200" y1="36" x2="200" y2="54" stroke="#475569" stroke-width="3"/><text x="200" y="72" text-anchor="middle" font-size="11" font-weight="800">R</text><line x1="270" y1="36" x2="270" y2="54" stroke="#475569" stroke-width="3"/><text x="270" y="72" text-anchor="middle" font-size="11" font-weight="800">S</text></svg>`,
      q: 'A metal rod has pins P, Q, R, S stuck to it with wax, and a candle heats the left end under pin P. Which pin will fall off first?',
      options: ['P', 'Q', 'R', 'S'],
      answer: 0,
      explanation: 'Pin P is closest to the candle flame, so heat reaches its wax first and melts it!'
    },
    { num: 19, topic: 'Conduction Experiment', q: 'What does the wax-pins-on-metal-rod experiment show?', options: ['Wax melts easily', 'The candle flame conducts heat', 'The thumbtacks expand when heated', 'Heat travels from a hot place to a cold place'], answer: 3, explanation: 'As pins P → Q → R → S drop in order, it proves heat conducts along the rod from the hot end to the cold end!' },
    { num: 20, topic: 'Convection', q: 'Water is a poor conductor of heat, so it is NOT heated by:', options: ['Absorption', 'Conduction', 'Radiation', 'Convection'], answer: 1, explanation: 'Water is heated mainly by convection, not conduction!' },
    { num: 21, topic: 'Conductors', q: 'Stainless steel pans are usually provided with copper bottoms because:', options: ['Copper bottom makes the pan more durable', 'Such pans appear colourful', 'Copper is a better conductor of heat than stainless steel', 'None of these'], answer: 2, explanation: 'Copper conducts heat much faster and more evenly than stainless steel!' },
    { num: 22, topic: 'Conduction', q: 'A cold steel spoon is dipped in a cup of hot milk. It transfers heat to its other end by the process of:', options: ['absorption', 'conduction', 'radiation', 'convection'], answer: 1, explanation: 'In a solid metal spoon, heat travels from the hot dipped end to the handle by conduction!' },
    { num: 23, topic: 'Assertion & Reason', q: 'Assertion (A): Convection takes place only in liquids and gases.\nReason (R): Convection requires actual movement of particles.', options: ['Both A and R are true, and R is the correct explanation of A', 'Both A and R are true, but R is not the correct explanation of A', 'A is true but R is false', 'A is false but R is true'], answer: 0, explanation: 'Both A and R are true! Particles in solids are locked in place, so only fluids (liquids & gases) can convect.' },
    { num: 24, topic: 'Assertion & Reason', q: 'Assertion (A): Radiation can travel through a vacuum.\nReason (R): Radiation does not require a medium for transfer of heat.', options: ['Both A and R are true, and R is the correct explanation of A', 'Both A and R are true, but R is not the correct explanation of A', 'A is true but R is false', 'A is false but R is true'], answer: 0, explanation: 'Both A and R are true, and R explains why radiation works across empty space!' },
    { num: 25, topic: 'Conduction & Boiling', q: 'Some restaurants use paper pots over a flame to boil soup. Why does the paper not catch fire?\n(i) The paper is thin so heat is conducted quickly to the water.\n(ii) Water has a boiling point lower than the burning temperature of paper.\n(iii) The paper is thick enough to withstand the flame.', options: ['(i) and (ii) only', '(i) and (iii) only', '(ii) and (iii) only', '(i), (ii) and (iii)'], answer: 0, explanation: 'Statements (i) and (ii) are true! Thin paper passes heat quickly to water, which caps the temperature at 100°C (below paper’s ignition point).' },
    { num: 26, topic: 'Thermometer Numerical', q: 'The mercury thread in a thermometer is 2 mm at the ice point (0°C) and 26 mm at the boiling point (100°C). What will its length be at 75°C?', options: ['18 mm', '20 mm', '22 mm', '24 mm'], answer: 1, explanation: 'Total rise for 100°C = 26 − 2 = 24 mm. For 75°C: 2 + (75/100 × 24) = 2 + 18 = 20 mm!' },
    {
      num: 27, topic: 'Heating-Cooling Graph',
      diagramSvg: `<svg viewBox="0 0 340 125" style="width:100%;max-width:340px;"><line x1="42" y1="100" x2="316" y2="100" stroke="#334155" stroke-width="2"/><line x1="42" y1="100" x2="42" y2="14" stroke="#334155" stroke-width="2"/><polyline points="42,76 150,26 232,26 296,56" fill="none" stroke="#ea580c" stroke-width="3.5"/><circle cx="42" cy="76" r="4" fill="#1e293b"/><text x="52" y="80" font-size="10" font-weight="800">P(0m,30°C)</text><circle cx="150" cy="26" r="4" fill="#1e293b"/><text x="148" y="18" text-anchor="middle" font-size="10" font-weight="800">Q(8m,100°C)</text><circle cx="232" cy="26" r="4" fill="#1e293b"/><text x="236" y="18" text-anchor="middle" font-size="10" font-weight="800">R(14m,100°C)</text><circle cx="296" cy="56" r="4" fill="#1e293b"/><text x="306" y="54" font-size="10" font-weight="800">S(18m)</text></svg>`,
      q: 'Based on the heating & cooling graph of water (P→Q→R→S), which statements are correct?\n(i) Evaporation only occurs from P to Q\n(ii) There is heat gain from P to R\n(iii) The water is boiled for 6 minutes\n(iv) Water exists in two states between Q and R',
      options: ['(i) and (ii) only', '(ii) and (iv) only', '(i) and (iii) only', '(ii), (iii) and (iv) only'],
      answer: 3,
      explanation: '(ii) Heat is gained P→R; (iii) Boiling lasts from 8 to 14 min = 6 minutes; (iv) Between Q & R liquid water boils into steam (2 states). Evaporation happens at all temperatures, so (i) is false!'
    },
    {
      num: 28, topic: 'Case Study • Thermometers',
      caseStudy: 'A teacher measured equal amounts of water in three beakers: Beaker A (heated on flame) = 70°C; Beaker B (kept in sunlight) = 35°C; Beaker C (in refrigerator) = 5°C. Available thermometers: Clinical (35°C–42°C), Laboratory (−10°C–110°C), Digital (−50°C–150°C). Room temp = 30°C.',
      q: 'Which thermometer can measure the temperature of Beaker A (70°C)?',
      options: ['Clinical only', 'Laboratory and digital', 'Digital only', 'All three'],
      answer: 1,
      explanation: '70°C fits inside both the Laboratory (−10°C to 110°C) and Digital (−50°C to 150°C) thermometer ranges!'
    },
    {
      num: 29, topic: 'Case Study • Thermometers',
      caseStudy: 'Beaker A is at 70°C, while a clinical thermometer has a range of 35°C–42°C.',
      q: "Why can't a clinical thermometer measure Beaker A's temperature?",
      options: ['Range too small', 'Not accurate', 'Too slow', 'None of these'],
      answer: 0,
      explanation: 'A clinical thermometer only goes up to 42°C, so its range is far too small for 70°C water!'
    },
    {
      num: 30, topic: 'Case Study • Thermometers',
      caseStudy: 'Beaker B was kept out in sunlight and warmed up from 30°C to 35°C.',
      q: 'Which type of heat transfer mainly heated Beaker B (sunlight)?',
      options: ['Conduction', 'Convection', 'Radiation', 'Absorption'],
      answer: 2,
      explanation: 'Sunlight reaches Earth and warms objects directly through thermal Radiation!'
    },
    {
      num: 31, topic: 'Case Study • Thermometers',
      caseStudy: 'Beaker C was kept inside a refrigerator and cooled to 5°C.',
      q: "Convert Beaker C's temperature (5°C) to Kelvin.",
      options: ['268 K', '278 K', '280 K', '300 K'],
      answer: 1,
      explanation: 'K = °C + 273 = 5 + 273 = 278 K!'
    }
  ]
};
