// Chapter 01: Measurement — Foundation Class VII Physics
// Built directly from the uploaded textbook pages (Pages 7–26)

window.MEASUREMENT_DATA = {
  id: 'measurement',
  title: 'Measurement',
  subtitle: 'SI Units, Prefixes, Special Units, Conversions & Vectors',
  icon: '📏',
  accent: '#10b981',
  soft: '#d1fae5',
  badge: 'Full Textbook Edition • 79 MCQs',
  featured: true,
  description:
    'Master FPS/CGS/MKS/SI systems, 7 fundamental & derived units, SI prefixes, Fermi to Parsec, Scalars & Vectors, and all 79 Level I & II textbook MCQs!',

  stories: [
    {
      id: 'ms-story-1',
      title: '1. Measurement & Systems of Units',
      badge: 'Pages 7–9 • FPS, CGS, MKS & SI',
      customSvg: `
        <svg viewBox="0 0 420 205" style="width:100%;max-height:245px;background:#fff;border-radius:12px;">
          <rect x="14" y="14" width="392" height="177" rx="12" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"/>
          <text x="210" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="#065f46">Measurement = Numerical Value (N) × Unit (U)</text>
          <g transform="translate(24,52)">
            <rect width="116" height="60" rx="10" fill="#fff" stroke="#a7f3d0" stroke-width="2"/>
            <text x="58" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">F.P.S.</text>
            <text x="58" y="42" text-anchor="middle" font-size="10" fill="#334155">Foot • Pound • Sec</text>
          </g>
          <g transform="translate(152,52)">
            <rect width="116" height="60" rx="10" fill="#fff" stroke="#a7f3d0" stroke-width="2"/>
            <text x="58" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">C.G.S.</text>
            <text x="58" y="42" text-anchor="middle" font-size="10" fill="#334155">cm • gram • Sec</text>
          </g>
          <g transform="translate(280,52)">
            <rect width="116" height="60" rx="10" fill="#fff" stroke="#a7f3d0" stroke-width="2"/>
            <text x="58" y="22" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">M.K.S.</text>
            <text x="58" y="42" text-anchor="middle" font-size="10" fill="#334155">metre • kg • Sec</text>
          </g>
          <rect x="24" y="124" width="372" height="52" rx="10" fill="#059669"/>
          <text x="210" y="146" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">🌍 S.I. System (1960) — International System of Units</text>
          <text x="210" y="164" text-anchor="middle" font-size="10.5" fill="#d1fae5">7 Fundamental Units + 2 Supplementary Units (radian & steradian)</text>
        </svg>
      `,
      caption: 'Every measurement needs a Numerical Value (N) and a Standard Unit (U). Second (s) is common to FPS, CGS, MKS, and SI!',
      lead: 'Measurement compares an unknown quantity with a known fixed standard called a Unit — turning guesses into exact science!',
      points: [
        '<strong>Two Essentials:</strong> Every measurement has a <strong>Numerical Value (N)</strong> and a <strong>Unit (U)</strong> (e.g., 5 kg → 5 is N, kg is U).',
        '<strong>Older Systems (L, M, T):</strong> <strong>F.P.S.</strong> (foot, pound, second), <strong>C.G.S.</strong> (cm, gram, second), <strong>M.K.S.</strong> (metre, kg, second). Notice <strong>second</strong> is common to all!',
        '<strong>S.I. System (1960):</strong> The global <strong>International System of Units</strong> (an extension of M.K.S.) with <strong>7 Fundamental Units</strong> + <strong>2 Supplementary Units</strong>.'
      ],
      funFact: 'When you switch to a smaller unit (like m → cm), the numerical value gets BIGGER (1 m = 100 cm)!',
      quickCheck: {
        question: 'Quick Check: Which fundamental unit is common to F.P.S., C.G.S., and M.K.S. systems?',
        options: ['Foot', 'Kilogram', 'Second', 'Metre'],
        correct: 2,
        explanation: 'Second (s) is the unit of time in FPS, CGS, MKS, and SI systems alike!'
      }
    },
    {
      id: 'ms-story-2',
      title: '2. 7 Fundamental, Supplementary & Derived Units',
      badge: 'Pages 9–11 • Building Blocks of Physics',
      customSvg: `
        <svg viewBox="0 0 420 205" style="width:100%;max-height:245px;background:#fff;border-radius:12px;">
          <g transform="translate(12,12)">
            <rect width="194" height="180" rx="12" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
            <text x="97" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">7 Fundamental Units</text>
            <text x="16" y="46" font-size="10.5" font-weight="700" fill="#1e3a8a">1. Length → metre (m)</text>
            <text x="16" y="64" font-size="10.5" font-weight="700" fill="#1e3a8a">2. Mass → kilogram (kg)</text>
            <text x="16" y="82" font-size="10.5" font-weight="700" fill="#1e3a8a">3. Time → second (s)</text>
            <text x="16" y="100" font-size="10.5" font-weight="700" fill="#1e3a8a">4. Current → ampere (A)</text>
            <text x="16" y="118" font-size="10.5" font-weight="700" fill="#1e3a8a">5. Temp → kelvin (K)</text>
            <text x="16" y="136" font-size="10.5" font-weight="700" fill="#1e3a8a">6. Luminous → candela (cd)</text>
            <text x="16" y="154" font-size="10.5" font-weight="700" fill="#1e3a8a">7. Substance → mole (mol)</text>
            <text x="97" y="172" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2563eb">+ rad (plane) & sr (solid angle)</text>
          </g>
          <g transform="translate(216,12)">
            <rect width="192" height="180" rx="12" fill="#fef3c7" stroke="#fde68a" stroke-width="2"/>
            <text x="96" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">Key Derived Units</text>
            <text x="16" y="48" font-size="10.5" font-weight="700" fill="#78350f">• Area (m²) & Volume (m³)</text>
            <text x="16" y="68" font-size="10.5" font-weight="700" fill="#78350f">• Density → kg/m³</text>
            <text x="16" y="88" font-size="10.5" font-weight="700" fill="#78350f">• Force → Newton (N)</text>
            <text x="16" y="108" font-size="10.5" font-weight="700" fill="#78350f">• Pressure → Pascal (Pa)</text>
            <text x="16" y="128" font-size="10.5" font-weight="700" fill="#78350f">• Energy → Joule (J)</text>
            <text x="16" y="148" font-size="10.5" font-weight="700" fill="#78350f">• Power → Watt (W = J/s)</text>
            <text x="16" y="168" font-size="10.5" font-weight="700" fill="#78350f">• Frequency → Hertz (Hz)</text>
          </g>
        </svg>
      `,
      caption: 'Fundamental quantities are independent; Derived quantities are built by combining fundamental quantities!',
      lead: 'All physical quantities in the universe are built from just 7 independent Fundamental quantities!',
      points: [
        '<strong>Fundamental Quantities (7):</strong> Length (m), Mass (kg), Time (s), Electric Current (A), Temperature (K), Luminous Intensity (cd), Amount of Substance (mol).',
        '<strong>Supplementary Units (2):</strong> <strong>Radian (rad)</strong> for plane angle and <strong>Steradian (sr)</strong> for solid angle.',
        '<strong>Derived Quantities:</strong> Expressed using fundamental ones — e.g., Speed (m/s), Density (kg/m³), Force (Newton, N), Pressure (Pascal, Pa), Energy (Joule, J), Power (Watt, W).'
      ],
      funFact: 'Kilowatt-hour (kWh) is a unit of ENERGY (not power!): 1 kWh = 3.6 × 10⁶ Joules!',
      quickCheck: {
        question: 'Quick Check: What is the SI unit of Solid Angle?',
        options: ['Radian', 'Steradian', 'Candela', 'Mole'],
        correct: 1,
        explanation: 'Plane angle is measured in Radian (rad), and Solid angle is measured in Steradian (sr)!'
      }
    },
    {
      id: 'ms-story-3',
      title: '3. SI Prefixes & Special Units (Fermi to Parsec)',
      badge: 'Pages 11–14 • Tiny to Cosmic Scales',
      customSvg: `
        <svg viewBox="0 0 420 205" style="width:100%;max-height:245px;background:#fff;border-radius:12px;">
          <rect x="14" y="14" width="392" height="177" rx="12" fill="#f5f3ff" stroke="#ddd6fe" stroke-width="2"/>
          <text x="210" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="#5b21b6">From Tiny Atoms to Distant Stars!</text>
          <g font-size="10.5" font-weight="700">
            <rect x="24" y="50" width="180" height="58" rx="10" fill="#fff" stroke="#c4b5fd"/>
            <text x="114" y="69" text-anchor="middle" fill="#6d28d9">🔬 Tiny Length Units</text>
            <text x="114" y="85" text-anchor="middle" font-size="9.5" fill="#475569">1 Fermi = 10⁻¹⁵ m • 1 Å = 10⁻¹⁰ m</text>
            <text x="114" y="100" text-anchor="middle" font-size="9.5" fill="#475569">1 nm = 10⁻⁹ m • 1 μm = 10⁻⁶ m</text>

            <rect x="216" y="50" width="180" height="58" rx="10" fill="#fff" stroke="#c4b5fd"/>
            <text x="306" y="69" text-anchor="middle" fill="#6d28d9">🌌 Cosmic Length Units</text>
            <text x="306" y="85" text-anchor="middle" font-size="9.5" fill="#475569">1 Light-year = 9.46 × 10¹⁵ m</text>
            <text x="306" y="100" text-anchor="middle" font-size="9.5" fill="#475569">1 Parsec = 3.26 light-years</text>

            <rect x="24" y="120" width="180" height="58" rx="10" fill="#fff" stroke="#c4b5fd"/>
            <text x="114" y="139" text-anchor="middle" fill="#047857">⚖️ Big Mass Units</text>
            <text x="114" y="156" text-anchor="middle" font-size="9.5" fill="#475569">1 Quintal = 100 kg</text>
            <text x="114" y="170" text-anchor="middle" font-size="9.5" fill="#475569">1 Metric Tonne = 1000 kg</text>

            <rect x="216" y="120" width="180" height="58" rx="10" fill="#fff" stroke="#c4b5fd"/>
            <text x="306" y="139" text-anchor="middle" fill="#b45309">⏱️ Special Time Units</text>
            <text x="306" y="156" text-anchor="middle" font-size="9.5" fill="#475569">1 Shake = 10⁻⁸ s (Smallest!)</text>
            <text x="306" y="170" text-anchor="middle" font-size="9.5" fill="#475569">1 Solar day = 86,400 s • Millennium = 1000 yr</text>
          </g>
        </svg>
      `,
      caption: 'Smallest length = Fermi (10⁻¹⁵ m), Biggest = Parsec! Smallest time = Shake (10⁻⁸ s), Biggest = Millennium!',
      lead: 'SI prefixes (powers of 10) and special units let physicists measure both atomic nuclei and galaxies cleanly!',
      points: [
        '<strong>Powers of 10 Prefixes:</strong> kilo (10³), mega (10⁶), giga (10⁹), tera (10¹²); milli (10⁻³), micro μ (10⁻⁶), nano (10⁻⁹), pico (10⁻¹²).',
        '<strong>Length Extremes:</strong> <strong>1 Fermi = 10⁻¹⁵ m</strong> (smallest practical unit), <strong>1 Angstrom (Å) = 10⁻¹⁰ m</strong>, <strong>1 Micron = 10⁻⁶ m</strong>, <strong>1 Light-year = 9.46 × 10¹⁵ m</strong> (distance, NOT time!), <strong>1 Parsec = 3.26 ly</strong> (biggest!).',
        '<strong>Mass & Time Specials:</strong> <strong>1 Quintal = 100 kg</strong>, <strong>1 Tonne = 1000 kg</strong>; <strong>1 Shake = 10⁻⁸ s</strong> (smallest time unit), <strong>1 Lunar month = 27.3 days</strong>.'
      ],
      funFact: 'A Light-Year sounds like a unit of time, but it is actually the DISTANCE light travels in one year (9.46 × 10¹² km)!',
      quickCheck: {
        question: 'Quick Check: Which of the following is the SMALLEST unit of time?',
        options: ['Second', 'Shake', 'Lunar month', 'Light-year'],
        correct: 1,
        explanation: '1 Shake = 10⁻⁸ seconds — the smallest special unit of time in your textbook! (Light-year is distance!)'
      }
    },
    {
      id: 'ms-story-4',
      title: '4. Smart Unit Conversions (Speed, Volume & Density)',
      badge: 'Pages 14–15 • Mastering Conversions',
      customSvg: `
        <svg viewBox="0 0 420 205" style="width:100%;max-height:245px;background:#fff;border-radius:12px;">
          <rect x="14" y="14" width="392" height="177" rx="12" fill="#f0f9ff" stroke="#bae6fd" stroke-width="2"/>
          <text x="210" y="38" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">Essential Conversion Shortcuts</text>
          <rect x="28" y="54" width="364" height="36" rx="8" fill="#fff" stroke="#7dd3fc"/>
          <text x="210" y="77" text-anchor="middle" font-size="12" font-weight="800" fill="#0284c7">km/h → m/s : Multiply by 5/18  |  m/s → km/h : × 18/5</text>
          <rect x="28" y="100" width="364" height="36" rx="8" fill="#fff" stroke="#7dd3fc"/>
          <text x="210" y="123" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">1 m³ = 10⁶ cm³ = 1000 Litres  |  1 Litre = 1000 cm³</text>
          <rect x="28" y="146" width="364" height="34" rx="8" fill="#fff" stroke="#7dd3fc"/>
          <text x="210" y="168" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">Density: 1 g/cm³ = 1000 kg/m³  •  1 N = 10⁵ dynes</text>
        </svg>
      `,
      caption: 'Memorize these 3 conversion shortcuts and you can solve any numerical in seconds!',
      lead: 'Converting between units cleanly is the #1 superpower in Class VII Physics numericals!',
      points: [
        '<strong>Speed Shortcut:</strong> <strong>1 km/h = 1000 m / 3600 s = 5/18 m/s</strong>. Example: 72 km/h = 72 × 5/18 = <strong>20 m/s</strong>; 90 km/h = <strong>25 m/s</strong>.',
        '<strong>Volume Shortcut:</strong> <strong>1 m³ = 10⁶ cm³ = 1000 litres</strong>. And <strong>1 litre = 1000 cm³ = 1 dm³ = 10⁻³ m³</strong>!',
        '<strong>Density & Force:</strong> <strong>Density = Mass ÷ Volume</strong>. To convert g/cm³ to kg/m³, multiply by <strong>1000</strong>! Also <strong>1 N = 10⁵ dynes</strong> and <strong>1 kg wt = 9.8 N</strong>.'
      ],
      funFact: '1 inch = 2.54 cm, and 1 kilometre ≈ 0.62 miles! Nautical miles are used in sea & air navigation.',
      quickCheck: {
        question: 'Quick Check: A tank holds 2 m³ of water. How many litres of water is that?',
        options: ['20 litres', '200 litres', '2000 litres', '2 litres'],
        correct: 2,
        explanation: '1 m³ = 1000 litres, so 2 m³ = 2 × 1000 = 2000 litres!'
      }
    },
    {
      id: 'ms-story-5',
      title: '5. Scalar vs Vector Quantities',
      badge: 'Pages 15–16 • Magnitude vs Direction',
      customSvg: `
        <svg viewBox="0 0 420 205" style="width:100%;max-height:245px;background:#fff;border-radius:12px;">
          <g transform="translate(12,14)">
            <rect width="192" height="177" rx="12" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"/>
            <text x="96" y="26" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065f46">Scalar Quantities</text>
            <text x="96" y="46" text-anchor="middle" font-size="10.5" font-weight="800" fill="#047857">Magnitude ONLY</text>
            <text x="20" y="76" font-size="10.5" font-weight="700" fill="#334155">• Mass (5 kg)</text>
            <text x="20" y="96" font-size="10.5" font-weight="700" fill="#334155">• Time (10 s)</text>
            <text x="20" y="116" font-size="10.5" font-weight="700" fill="#334155">• Distance & Speed</text>
            <text x="20" y="136" font-size="10.5" font-weight="700" fill="#334155">• Temperature & Charge</text>
            <text x="20" y="156" font-size="10.5" font-weight="700" fill="#047857">• Electric Current (Scalar!)</text>
          </g>
          <g transform="translate(216,14)">
            <rect width="192" height="177" rx="12" fill="#eef2ff" stroke="#a5b4fc" stroke-width="2"/>
            <text x="96" y="26" text-anchor="middle" font-size="12.5" font-weight="800" fill="#3730a3">Vector Quantities</text>
            <text x="96" y="46" text-anchor="middle" font-size="10.5" font-weight="800" fill="#4f46e5">Magnitude + Direction</text>
            <text x="20" y="76" font-size="10.5" font-weight="700" fill="#334155">• Displacement (5 m East)</text>
            <text x="20" y="96" font-size="10.5" font-weight="700" fill="#334155">• Velocity (20 m/s North)</text>
            <text x="20" y="116" font-size="10.5" font-weight="700" fill="#334155">• Acceleration (a)</text>
            <text x="20" y="136" font-size="10.5" font-weight="700" fill="#334155">• Force & Weight (N)</text>
            <text x="20" y="158" font-size="10" font-weight="800" fill="#4f46e5">Follows vector algebra!</text>
          </g>
        </svg>
      `,
      caption: 'Scalars need only a number + unit; Vectors need a number + unit + direction!',
      lead: 'Saying "walk 5 metres" is a scalar (distance). Saying "walk 5 metres East" is a vector (displacement)!',
      points: [
        '<strong>Scalar Quantities:</strong> Have <strong>magnitude only</strong> and follow ordinary algebra (30 kg + 54 kg = 84 kg). Examples: Mass, time, temperature, distance, speed, electric charge, electric current.',
        '<strong>Vector Quantities:</strong> Have <strong>both magnitude AND direction</strong> and follow vector algebra. Examples: Displacement, velocity, acceleration, force, weight.',
        '<strong>Opposite Vectors:</strong> Two equal vectors in opposite directions cancel out to <strong>ZERO</strong>! Example: 25 N East + 10 N West = <strong>15 N East</strong>.'
      ],
      funFact: 'Even though electric current flows in wires, it does NOT obey vector addition rules — so Electric Current is a SCALAR quantity!',
      quickCheck: {
        question: 'Quick Check: A force of 25 N acts East and another force of 10 N acts West. What is the resultant force?',
        options: ['35 N East', '15 N East', '35 N West', '15 N West'],
        correct: 1,
        explanation: 'Opposite directions subtract: 25 N − 10 N = 15 N towards the stronger direction (East)!'
      }
    },
    {
      id: 'ms-story-6',
      title: '6. Drawing Vectors to Scale (Tail & Head)',
      badge: 'Pages 16–17 • Graphical Representation',
      customSvg: `
        <svg viewBox="0 0 420 205" style="width:100%;max-height:245px;background:#fff;border-radius:12px;">
          <rect x="14" y="14" width="392" height="177" rx="12" fill="#fffbeb" stroke="#fde68a" stroke-width="2"/>
          <text x="210" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">How to Draw a Vector Arrow</text>
          <!-- Arrow -->
          <circle cx="66" cy="96" r="6" fill="#4f46e5"/>
          <line x1="66" y1="96" x2="310" y2="96" stroke="#4f46e5" stroke-width="5"/>
          <polygon points="310,86 334,96 310,106" fill="#4f46e5"/>
          <text x="66" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">Tail (Start O)</text>
          <text x="200" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#4f46e5">Length = Magnitude (e.g. 3 cm = 30 km)</text>
          <text x="328" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">Head (Direction → East)</text>
          <text x="210" y="164" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309">Scale Example: 1 cm = 10 N → 30 N East = 3 cm arrow East!</text>
        </svg>
      `,
      caption: 'A vector arrow’s length represents its magnitude using a chosen scale, and its arrowhead points in its direction!',
      lead: 'You can draw any force or displacement on paper as a neat arrow using a scale!',
      points: [
        '<strong>Parts of a Vector Arrow:</strong> The starting point (O) is the <strong>Tail</strong>; the pointed end (Q) is the <strong>Head</strong>.',
        '<strong>Length = Magnitude:</strong> Choose a clean scale (like <strong>1 cm = 10 N</strong>). Then 30 N is drawn as a 3 cm arrow, and 40 N as a 4 cm arrow!',
        '<strong>Finding Scale:</strong> If a 15 N force is drawn 3 cm long, then Scale = 15 N ÷ 3 cm → <strong>1 cm = 5 N</strong>.'
      ],
      funFact: 'The magnitude of a vector P⃗ is written with vertical bars: |P⃗|!',
      quickCheck: {
        question: 'Quick Check: A force of 15 N is represented by a vector arrow 3 cm long. What scale was used?',
        options: ['1 cm = 3 N', '1 cm = 5 N', '1 cm = 7.5 N', '1 cm = 10 N'],
        correct: 1,
        explanation: '15 N ÷ 3 cm = 5 N per cm → Scale is 1 cm = 5 N!'
      }
    }
  ],

  // ALL 40 LEVEL I TEXTBOOK MCQs (Pages 18–21)
  level1: [
    { num: 1, topic: 'SI Units', q: 'What is the SI unit of pressure?', options: ['mm of Hg', 'pascal', 'bar', 'dyne/cm²'], answer: 1, explanation: 'Pascal (Pa = N/m²) is the SI unit of pressure!' },
    { num: 2, topic: 'Time Units', q: 'Which of the following is a unit of time?', options: ['light year', 'angstrom', 'leap year', 'Newton'], answer: 2, explanation: 'A leap year (366 days) measures time! Light-year and angstrom measure length; Newton measures force.' },
    { num: 3, topic: 'SI Units', q: 'In the SI system, the unit of temperature is:', options: ['degree celsius', 'degree Fahrenheit', 'degree centigrade', 'Kelvin'], answer: 3, explanation: 'Kelvin (K) is the SI unit of temperature.' },
    { num: 4, topic: 'Supplementary Units', q: 'What is the unit of solid angle?', options: ['Second', 'Steradian', 'Kilogram', 'Candela'], answer: 1, explanation: 'Solid angle is measured in Steradian (sr); plane angle is in Radian (rad).' },
    { num: 5, topic: 'Fundamental Units', q: 'The symbol to represent Amount of Substance is:', options: ['K', 'A', 'Cd', 'mol'], answer: 3, explanation: 'Amount of substance is measured in mole, with symbol mol!' },
    { num: 6, topic: 'Special Units', q: 'AU stands for:', options: ['Astronomy Unit', 'Astronomical Unit', 'Astrological Unit', 'Archaeological Unit'], answer: 1, explanation: 'AU = Astronomical Unit (average distance from Earth to Sun).' },
    { num: 7, topic: 'Cosmic Units', q: 'One light-year distance is equal to:', options: ['9.46 × 10¹² km', '9.46 × 10¹⁴ km', '9.46 × 10¹² m', '9.46 × 10¹⁵ km'], answer: 0, explanation: '1 light-year = 9.46 × 10¹⁵ m = 9.46 × 10¹² km!' },
    { num: 8, topic: 'Special Units', q: 'One micron is equal to:', options: ['10⁻³ m', '10⁻⁶ m', '10⁻⁴ m', '10⁻⁸ m'], answer: 1, explanation: '1 micron (micrometre, μm) = 10⁻⁶ m!' },
    { num: 9, topic: 'Special Units', q: 'The unit "angstrom" is used to measure:', options: ['Very small lengths', 'Time', 'Force', 'Mass'], answer: 0, explanation: '1 Angstrom (Å) = 10⁻¹⁰ m — used for atomic-scale tiny lengths!' },
    { num: 10, topic: 'Time Units', q: 'Which of the following is the smallest unit of time?', options: ['Second', 'Shake', 'Minute', 'Hour'], answer: 1, explanation: '1 shake = 10⁻⁸ seconds — far smaller than a second!' },
    { num: 11, topic: 'Derived Quantities', q: 'Which of the following is a derived quantity?', options: ['Mass', 'Length', 'Time', 'Speed'], answer: 3, explanation: 'Speed = Distance / Time, derived from length and time!' },
    { num: 12, topic: 'Volume Conversion', q: '10⁴ cm³ is equal to:', options: ['1/1000 m³', '1/100 m³', '10 m³', '100 m³'], answer: 1, explanation: '1 m³ = 10⁶ cm³, so 10⁴ cm³ = 10⁴ / 10⁶ m³ = 1/100 m³!' },
    { num: 13, topic: 'Unit Conversion', q: 'Convert 360 cm h⁻¹ into km s⁻¹:', options: ['10⁻⁶', '10⁻⁵', '36 × 10⁻⁶', '360 × 10⁻⁶'], answer: 0, explanation: '360 cm = 360 × 10⁻⁵ km; 1 h = 3600 s. So (360 × 10⁻⁵) / 3600 = 10⁻⁶ km/s!' },
    { num: 14, topic: 'Speed Conversion', q: '1 km/h is equal to how many m/s?', options: ['5/18', '18/5', '10', '1/5'], answer: 0, explanation: '1 km/h = 1000 m / 3600 s = 5/18 m/s!' },
    { num: 15, topic: 'Volume Conversion', q: '1 m³ is equal to:', options: ['10⁶ cm³', '10⁴ cm³', '100 cm³', '10² cm³'], answer: 0, explanation: '1 m = 100 cm, so 1 m³ = (100 cm)³ = 10⁶ cm³!' },
    { num: 16, topic: 'Unit Conversion', q: 'Convert 2 kg·m²·s⁻² into g·cm²·s⁻²:', options: ['1 × 10⁷', '2 × 10⁷', '3 × 10⁷', '4 × 10⁷'], answer: 1, explanation: '1 kg = 10³ g and 1 m² = 10⁴ cm², so 2 × 10³ × 10⁴ = 2 × 10⁷ g·cm²·s⁻²!' },
    { num: 17, topic: 'Density Numerical', q: 'Density of a cuboid of mass 200 g with dimensions length 2 cm, breadth 4 cm, and height 5 cm is (in kg/m³):', options: ['1000', '3000', '5000', '2000 kg/m³'], answer: 2, explanation: 'Volume = 2×4×5 = 40 cm³. Density = 200 / 40 = 5 g/cm³ = 5 × 1000 = 5000 kg/m³!' },
    { num: 18, topic: 'Mass Conversion', q: 'The total mass of two objects of masses 1050 kg and 12 tonnes is:', options: ['130.5 quintals', '225 tonnes', '11.2 quintals', '12 tonnes'], answer: 0, explanation: '12 tonnes = 12,000 kg. Total = 13,050 kg. Since 1 quintal = 100 kg, 13,050 / 100 = 130.5 quintals!' },
    { num: 19, topic: 'Volume Units', q: '1 litre is equal to:', options: ['10³ cm³', '1 dm³', '10⁻³ m³', 'All the above'], answer: 3, explanation: '1 litre equals 1000 cm³ (10³ cm³), 1 dm³, AND 10⁻³ m³ — all three!' },
    { num: 20, topic: 'Fundamental Quantities', q: 'Which of the following is a fundamental quantity?', options: ['Area', 'Length', 'Density', 'Speed'], answer: 1, explanation: 'Length is one of the 7 fundamental quantities; Area, Density, and Speed are derived.' },
    { num: 21, topic: 'Mass Units', q: '1 tonne is equal to:', options: ['100 kg', '1000 g', '1000 kg', '10000 g'], answer: 2, explanation: '1 metric tonne = 1000 kg (and 1 quintal = 100 kg).' },
    { num: 22, topic: 'SI Units', q: 'The SI unit of amount of substance is:', options: ['Mole', 'Candela', 'Radian', 'Kelvin'], answer: 0, explanation: 'Mole (mol) is the SI unit of amount of substance.' },
    { num: 23, topic: 'Derived Units', q: 'kWh is a unit of:', options: ['Time', 'Power', 'Energy', 'Stress'], answer: 2, explanation: 'kWh (kilowatt-hour) = Power × Time = Electrical Energy!' },
    { num: 24, topic: 'Fundamental Units', q: 'Which one of the following is a fundamental unit?', options: ['Watt', 'Joule/sec', 'Ampere', 'Newton'], answer: 2, explanation: 'Ampere (electric current) is one of the 7 SI fundamental units!' },
    { num: 25, topic: 'Energy Conversion', q: '1 kWh is equal to:', options: ['3600 J', '1800 J', '3.6 × 10⁶ J', '36 × 10⁹ J'], answer: 2, explanation: '1 kWh = 1000 W × 3600 s = 3,600,000 J = 3.6 × 10⁶ J!' },
    { num: 26, topic: 'Systems of Units', q: 'The fundamental unit which is common in F.P.S. and M.K.S. is:', options: ['Foot', 'Second', 'Kilogram', 'Pound'], answer: 1, explanation: 'Second (s) is the time unit in FPS, CGS, MKS, and SI!' },
    { num: 27, topic: 'Pressure Units', q: 'Bar is the unit of:', options: ['Temperature', 'Heat', 'Atmospheric pressure', 'Current'], answer: 2, explanation: 'Bar is a unit used to measure atmospheric pressure.' },
    { num: 28, topic: 'Speed Conversion', q: 'Convert 90 km/h to m/s:', options: ['20', '25', '22.5', '18'], answer: 1, explanation: '90 × (5/18) = 5 × 5 = 25 m/s!' },
    { num: 29, topic: 'Scalars & Vectors', q: 'Which of the following is NOT a vector quantity?', options: ['Force', 'Acceleration', 'Time', 'Velocity'], answer: 2, explanation: 'Time has magnitude only — it is a scalar quantity.' },
    { num: 30, topic: 'Scalars & Vectors', q: 'Scalars have only:', options: ['Magnitude', 'Direction', 'Both', 'None'], answer: 0, explanation: 'Scalar quantities have only magnitude and no direction.' },
    { num: 31, topic: 'Scalars & Vectors', q: 'Time is a:', options: ['scalar', 'vector', 'tensor', 'none'], answer: 0, explanation: 'Time is a scalar quantity.' },
    { num: 32, topic: 'Scalars & Vectors', q: 'Electric current is a:', options: ['scalar', 'vector', 'tensor', 'none'], answer: 0, explanation: 'Electric current adds by ordinary algebra (not vector addition), so it is a scalar!' },
    { num: 33, topic: 'Scalars & Vectors', q: 'Which of the following is a scalar quantity?', options: ['Electric charge', 'Force', 'Velocity', 'Displacement'], answer: 0, explanation: 'Electric charge has magnitude only (scalar); Force, Velocity, and Displacement are vectors.' },
    { num: 34, topic: 'Scalars & Vectors', q: 'The quantity that has both magnitude & direction is:', options: ['Scalar', 'Vector', 'Derived', 'Fundamental'], answer: 1, explanation: 'A vector quantity has both magnitude and direction!' },
    { num: 35, topic: 'Scalars & Vectors', q: 'Which of the following is a vector quantity?', options: ['Distance', 'Speed', 'Force', 'Mass'], answer: 2, explanation: 'Force requires both magnitude and direction, making it a vector!' },
    { num: 36, topic: 'Vector Resultant', q: 'A vector of magnitude 25 N acts east, and another of 10 N acts west. What is the resultant?', options: ['35 N east', '15 N east', '35 N west', '15 N west'], answer: 1, explanation: 'Opposite directions subtract: 25 N − 10 N = 15 N East!' },
    { num: 37, topic: 'Scalars & Vectors', q: 'A scalar quantity:', options: ['Always has a mass', 'Is a quantity that is completely specified by its magnitude', 'Shows direction', 'Does not have unit'], answer: 1, explanation: 'A scalar is completely specified by its magnitude (numerical value + unit).' },
    { num: 38, topic: 'Scalars & Vectors', q: 'A vector quantity:', options: ['Specifies magnitude', 'Specifies direction', 'Specifies both magnitude and direction', 'None of these'], answer: 2, explanation: 'Vectors specify BOTH magnitude and direction!' },
    { num: 39, topic: 'Scalars & Vectors', q: '__________ is an example of a scalar quantity:', options: ['Velocity', 'Force', 'Distance', 'Acceleration'], answer: 2, explanation: 'Distance is a scalar (no direction); Velocity, Force, and Acceleration are vectors.' },
    { num: 40, topic: 'Vector Scale', q: 'A force of 15 N is represented by a vector 3 cm long. What scale is used?', options: ['1 cm = 3 N', '1 cm = 5 N', '1 cm = 7.5 N', '1 cm = 10 N'], answer: 1, explanation: '15 N ÷ 3 cm = 5 N per cm → Scale is 1 cm = 5 N!' }
  ],

  // ALL 39 LEVEL II TEXTBOOK MCQs (Pages 21–25)
  level2: [
    { num: 1, topic: 'Force Units', q: 'If 10 newton = x dynes, the value of x is:', options: ['10', '10³', '10⁵', '10⁶'], answer: 3, explanation: '1 N = 10⁵ dynes, so 10 N = 10 × 10⁵ = 10⁶ dynes!' },
    { num: 2, topic: 'Length Units', q: 'Which of the following is a unit of length?', options: ['Lunar month', 'Kelvin', 'Candela', 'Light year'], answer: 3, explanation: 'Light-year is the distance light travels in one year — a unit of length!' },
    { num: 3, topic: 'Conversions', q: '1 kilometre is equal to how many miles?', options: ['0.84', '0.956', '1.6', '0.62'], answer: 3, explanation: '1 mile ≈ 1.61 km, so 1 km ≈ 0.62 miles!' },
    { num: 4, topic: 'Special Units', q: 'Nautical mile is a unit of distance used in:', options: ['Land measurement', 'Navigation', 'Astronomy', 'Boundaries of countries'], answer: 1, explanation: 'Nautical miles are used in sea and air navigation!' },
    { num: 5, topic: 'Conversions', q: 'One inch = _______ centimetre:', options: ['3', '2.54', '2.7', '2.67'], answer: 1, explanation: '1 inch = exactly 2.54 cm!' },
    { num: 6, topic: 'Force Units', q: 'How many dynes are there in 1 gram weight?', options: ['980', '375', '9.8', '9800'], answer: 0, explanation: 'In CGS units, g = 980 cm/s², so 1 g-wt = 1 g × 980 cm/s² = 980 dynes!' },
    { num: 7, topic: 'Light Speed Numerical', q: 'A light signal travels for 2 × 10⁻⁶ s. How far does it travel? (Speed of light = 3 × 10⁸ m/s)', options: ['300 m', '600 m', '150 m', '100 m'], answer: 1, explanation: 'Distance = Speed × Time = (3 × 10⁸) × (2 × 10⁻⁶) = 6 × 10² = 600 m!' },
    { num: 8, topic: 'Volume Conversion', q: 'A tank holds 2 m³ of water. How many litres is this?', options: ['200', '2000', '20', '2'], answer: 1, explanation: '1 m³ = 1000 litres, so 2 m³ = 2000 litres!' },
    { num: 9, topic: 'Density Numerical', q: 'A material has density 800 kg/m³. Find its mass if volume = 0.5 m³.', options: ['100 kg', '200 kg', '300 kg', '400 kg'], answer: 3, explanation: 'Mass = Density × Volume = 800 × 0.5 = 400 kg!' },
    { num: 10, topic: 'Volume Conversion', q: 'Convert 0.02 m³ to cm³:', options: ['200', '2000', '20000', '200000'], answer: 2, explanation: '0.02 × 10⁶ = 20,000 cm³!' },
    { num: 11, topic: 'Speed Numerical', q: 'A runner completes 400 m in 50 s. Find speed in km/h:', options: ['20 km/h', '28.8 km/h', '36 km/h', '14.4 km/h'], answer: 1, explanation: 'Speed = 400/50 = 8 m/s. In km/h: 8 × (18/5) = 28.8 km/h!' },
    { num: 12, topic: 'Volume Numerical', q: 'A cube has side 0.3 m. Find its volume in cm³:', options: ['27000', '2700', '30000', '270000'], answer: 0, explanation: 'Side = 0.3 m = 30 cm. Volume = 30 × 30 × 30 = 27,000 cm³!' },
    { num: 13, topic: 'Volume Conversion', q: 'Convert 5 × 10⁴ cm³ into m³:', options: ['5 × 10⁻²', '5 × 10⁻³', '5 × 10⁻⁴', '5 × 10⁻¹'], answer: 0, explanation: '(5 × 10⁴) / 10⁶ = 5 × 10⁻² m³!' },
    { num: 14, topic: 'Cosmic Numerical', q: 'If 1 parsec = 3.26 light-years (1 ly = 9.46 × 10¹⁵ m), how many metres is 2 parsecs?', options: ['6.16 × 10¹⁵', '6.16 × 10¹⁶', '3.26 × 10¹⁶', '3.26 × 10¹⁵'], answer: 1, explanation: '2 × 3.26 × 9.46 × 10¹⁵ ≈ 61.68 × 10¹⁵ = 6.16 × 10¹⁶ m!' },
    { num: 15, topic: 'Volume Numerical', q: 'A cuboid tank measures 40 cm × 30 cm × 50 cm. Find its volume in litres:', options: ['40', '50', '60', '70'], answer: 2, explanation: 'Volume = 40 × 30 × 50 = 60,000 cm³. Divide by 1000 → 60 litres!' },
    { num: 16, topic: 'SI Prefixes', q: 'One nanometre is equal to:', options: ['10⁹ mm', '10⁻⁶ cm', '10⁻⁷ cm', '10⁻⁹ cm'], answer: 2, explanation: '1 nm = 10⁻⁹ m = 10⁻⁹ × 100 cm = 10⁻⁷ cm!' },
    { num: 17, topic: 'Matching • NSO-2019', q: 'Match Column I with Column II:\na) 600 mm — i) 6 m\nb) 600 cm — ii) 60 cm\nc) 600 m — iii) 600000 m\nd) 600 km — iv) 60000 cm', options: ['(a)-(iv), (b)-(i), (c)-(ii), (d)-(iii)', '(a)-(ii), (b)-(i), (c)-(iv), (d)-(iii)', '(a)-(ii), (b)-(i), (c)-(iii), (d)-(iv)', '(a)-(i), (b)-(ii), (c)-(iii), (d)-(iv)'], answer: 1, explanation: '600 mm = 60 cm (ii); 600 cm = 6 m (i); 600 m = 60,000 cm (iv); 600 km = 600,000 m (iii)!' },
    { num: 18, topic: 'Time • NSTSE-2016', q: 'Which event is used for the measurement of time?', options: ['Occurrence of an earthquake', 'Speedometer in a vehicle', 'Motion of a pendulum', 'Collision of a meteorite with a planet'], answer: 2, explanation: 'A pendulum repeats its swing at regular intervals (periodic motion), making it ideal for measuring time!' },
    { num: 19, topic: '24-Hour Clock', q: '4:15 p.m. in 12-hour clock is written as _______ in 24-hour clock system:', options: ['11 hours 45 minutes', '4 hours 45 minutes', '22 hours 15 minutes', '16 hours 15 minutes'], answer: 3, explanation: 'Add 12 hours for p.m.: 4 + 12 = 16 → 16 hours 15 minutes!' },
    { num: 20, topic: 'Length Conversion', q: 'One centimetre is equal to:', options: ['10 km', '0.00001 km', '0.01 km', '0.001 km'], answer: 1, explanation: '1 km = 100,000 cm, so 1 cm = 1/100,000 km = 0.00001 km!' },
    { num: 21, topic: 'Instruments', q: 'The instrument used to measure the volume of milk is:', options: ['metre scale', 'vernier caliper', 'measuring cylinder', 'stop watch'], answer: 2, explanation: 'Liquid volumes (like milk or water) are measured with a measuring cylinder.' },
    { num: 22, topic: 'Instruments', q: 'To measure the girth (circumference) of a tree one may use:', options: ['measuring tape', 'beam balance', 'balance wheel', 'spring balance'], answer: 0, explanation: 'A flexible measuring tape easily wraps around curved surfaces like a tree trunk!' },
    { num: 23, topic: 'SI System', q: 'The S.I. system of measurement is the abbreviation of:', options: ['International Measurement System', 'Standard of India', 'International System of Units', 'International Standard of Units'], answer: 2, explanation: 'S.I. stands for International System of Units (Système International).' },
    { num: 24, topic: 'SI Units', q: 'The SI unit of _______ is named after André-Marie Ampère?', options: ['Power', 'Potential difference', 'Electric current', 'Energy'], answer: 2, explanation: 'Electric current is measured in Ampere (A)!' },
    { num: 25, topic: 'Derived Units', q: 'rad/sec is the unit of:', options: ['Angular displacement', 'Angular velocity', 'Angular acceleration', 'Angular momentum'], answer: 1, explanation: 'Angular displacement (rad) per unit time (sec) = Angular velocity!' },
    { num: 26, topic: 'Fundamental vs Derived', q: 'Which of the following is different from the others?', options: ['Mass', 'Length', 'Time', 'Density'], answer: 3, explanation: 'Mass, Length, and Time are fundamental quantities; Density is a derived quantity!' },
    { num: 27, topic: 'Cosmic Numerical', q: 'A star is 4.5 light-years away. Convert this distance into metres (1 ly = 9.46 × 10¹⁵ m):', options: ['20 × 10¹⁶', '3.52 × 10¹⁷', '4.26 × 10¹⁶', '2.10 × 10²¹'], answer: 2, explanation: '4.5 × 9.46 × 10¹⁵ = 42.57 × 10¹⁵ ≈ 4.26 × 10¹⁶ m!' },
    { num: 28, topic: 'Speed Conversion', q: 'A spacecraft travels at 8 km/s. Convert this speed to km/h:', options: ['18,000', '28,800', '8,000', '2,880'], answer: 1, explanation: '1 hour = 3600 seconds → 8 × 3600 = 28,800 km/h!' },
    { num: 29, topic: 'Vectors', q: 'The resultant of two vectors becomes zero when they are:', options: ['Perpendicular to each other', 'Equal in magnitude and opposite in direction', 'In the same direction', 'At 60° to each other'], answer: 1, explanation: 'Two equal vectors pointing in exact opposite directions cancel each other completely!' },
    { num: 30, topic: 'Vector Displacement', q: 'A truck moves 400 m north, then 300 m south. Net displacement is:', options: ['100 m south', '100 m north', '700 m', '300 m north'], answer: 1, explanation: '400 m North − 300 m South = 100 m North!' },
    { num: 31, topic: 'Assertion & Reason', q: 'Assertion (A): Newton is a derived unit.\nReason (R): Newton can be expressed in terms of kilogram, metre, and second.', options: ['Both A and R are true & R explains A', 'Both A and R are true but R does not explain A', 'A is true but R is false', 'A is false but R is true'], answer: 0, explanation: 'Both A and R are true! 1 N = 1 kg·m/s², built directly from fundamental units.' },
    { num: 32, topic: 'Assertion & Reason', q: 'Assertion (A): When we change the unit of measurement of a quantity, its numerical value also changes.\nReason (R): Smaller the unit of measurement, smaller is its numerical value.', options: ['Both A and R are true & R explains A', 'Both A and R are true but R does not explain A', 'A is true but R is false', 'A is false but R is true'], answer: 2, explanation: 'A is TRUE, but R is FALSE! Smaller unit gives a LARGER numerical value (e.g., 1 m = 100 cm)!' },
    { num: 33, topic: 'Assertion & Reason', q: 'Assertion (A): Density is a derived physical quantity.\nReason (R): Density cannot be derived from the fundamental physical quantities.', options: ['Both A and R are true & R explains A', 'Both A and R are true but R does not explain A', 'A is true but R is false', 'A is false but R is true'], answer: 2, explanation: 'A is TRUE, but R is FALSE! Density = Mass / Volume (kg/m³), derived directly from Mass and Length.' },
    { num: 34, topic: 'Assertion & Reason', q: 'Assertion (A): One radian is the angle subtended at the centre of a circle by an arc equal in length to the radius.\nReason (R): Radian is the unit of distance.', options: ['Both A and R are true & R explains A', 'Both A and R are true but R does not explain A', 'A is true but R is false', 'A is false but R is true'], answer: 2, explanation: 'A is TRUE, but R is FALSE! Radian is the supplementary unit of plane ANGLE, not distance.' },
    { num: 35, topic: 'Assertion & Reason', q: 'Assertion (A): Mass, length and time are fundamental physical quantities.\nReason (R): They are independent of each other.', options: ['Both A and R are true & R explains A', 'Both A and R are true but R does not explain A', 'A is true but R is false', 'A is false but R is true'], answer: 0, explanation: 'Both A and R are true! Being independent of one another is the exact definition of fundamental quantities.' },
    {
      num: 36, topic: 'Case Study • Systems of Units',
      caseStudy: 'A system of units chooses certain units as fundamental and derives all others from them: C.G.S (cm, g, s), M.K.S (m, kg, s), F.P.S (ft, lb, s), and S.I. (1960: 7 fundamental units + 2 supplementary units — radian & steradian).',
      q: 'Which of the following is NOT the name of a physical quantity?',
      options: ['Kilogram', 'Density', 'Impulse', 'Energy'],
      answer: 0,
      explanation: 'Kilogram is a UNIT (of mass), whereas Density, Impulse, and Energy are physical quantities!'
    },
    {
      num: 37, topic: 'Case Study • Systems of Units',
      caseStudy: 'In the SI system, Mass is measured in kilograms (kg), while Force and Weight are measured in Newtons (N).',
      q: 'The statement "The weight of a body is 12 g" is incorrect because:',
      options: ['Weight is a force and should be expressed in newton (N).', 'The correct symbol for gram is gm.', 'Weight should always be expressed in kilogram (kg).', 'Weight is measured using a spring balance and not a beam balance.'],
      answer: 0,
      explanation: 'Weight is the gravitational force on a body, so its proper SI unit is Newton (N) — gram is a unit of mass!'
    },
    {
      num: 38, topic: 'Case Study • Systems of Units',
      caseStudy: 'Energy = Force × Length (1 Joule = 1 N·m).',
      q: 'If the unit of force and length are both doubled, the unit of energy will become:',
      options: ['1/2 times', '2 times', '4 times', '1/4 times'],
      answer: 2,
      explanation: 'Energy = Force × Length → (2 × Force) × (2 × Length) = 4 times!'
    },
    {
      num: 39, topic: 'Case Study • Systems of Units',
      caseStudy: 'Weight on Earth = mass × g, where acceleration due to gravity g = 9.8 m/s².',
      q: '1 kg wt is equal to:',
      options: ['5.4 N', '4.5 N', '9.8 N', '8.9 N'],
      answer: 2,
      explanation: '1 kg wt = 1 kg × 9.8 m/s² = 9.8 N!'
    }
  ]
};
