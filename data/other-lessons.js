// Interactive Modules for Motion & Time and Measurement

window.OTHER_LESSONS_DATA = [
  {
    id: 'motion-time',
    title: 'Motion & Time',
    subtitle: 'Speed, Distance-Time Graphs & Pendulums',
    icon: '🚀',
    accent: '#0ea5e9',
    soft: '#e0f2fe',
    badge: 'Complete Chapter • 14 MCQs',
    description:
      'Master Speed = Distance ÷ Time, uniform vs non-uniform motion, simple pendulums, and distance-time graphs!',
    stories: [
      {
        id: 'mt-story-1',
        title: '1. Speed, Uniform Motion & Pendulums',
        badge: 'Lesson 3 • Kinematics',
        customSvg: `
          <svg viewBox="0 0 380 180" style="width:100%;max-height:210px;background:#fff;border-radius:12px;">
            <rect x="16" y="18" width="166" height="144" rx="14" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2"/>
            <text x="99" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">Speed Formula</text>
            <polygon points="99,56 46,144 152,144" fill="#fff" stroke="#0284c7" stroke-width="2.5"/>
            <line x1="72" y1="102" x2="126" y2="102" stroke="#0284c7" stroke-width="2"/>
            <line x1="99" y1="102" x2="99" y2="144" stroke="#0284c7" stroke-width="2"/>
            <text x="99" y="92" text-anchor="middle" font-size="18" font-weight="800" fill="#0369a1">D</text>
            <text x="77" y="132" text-anchor="middle" font-size="16" font-weight="800" fill="#0284c7">S</text>
            <text x="121" y="132" text-anchor="middle" font-size="16" font-weight="800" fill="#0284c7">T</text>

            <rect x="198" y="18" width="166" height="144" rx="14" fill="#eef2ff" stroke="#c7d2fe" stroke-width="2"/>
            <text x="281" y="44" text-anchor="middle" font-size="13" font-weight="800" fill="#3730a3">Simple Pendulum</text>
            <line x1="235" y1="60" x2="327" y2="60" stroke="#475569" stroke-width="4"/>
            <line x1="281" y1="60" x2="250" y2="124" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
            <line x1="281" y1="60" x2="312" y2="124" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
            <line x1="281" y1="60" x2="281" y2="132" stroke="#4f46e5" stroke-width="2.5"/>
            <circle cx="281" cy="134" r="12" fill="#4f46e5"/>
            <circle cx="250" cy="126" r="8" fill="#a5b4fc"/>
            <circle cx="312" cy="126" r="8" fill="#a5b4fc"/>
          </svg>
        `,
        caption: 'Speed = Distance ÷ Time. A simple pendulum swings in periodic motion with a fixed time period.',
        lead: 'Motion tells us how fast an object changes position over time!',
        points: [
          '<strong>Speed Formula:</strong> <strong>Speed = Distance ÷ Time</strong>. SI unit of speed is <strong>m/s</strong> (vehicles often show <strong>km/h</strong>).',
          '<strong>Speedometer vs Odometer:</strong> A <strong>speedometer</strong> shows instant speed; an <strong>odometer</strong> measures total distance travelled.',
          '<strong>Uniform Motion:</strong> Covering equal distances in equal intervals of time (straight diagonal line on a distance-time graph).',
          '<strong>Simple Pendulum:</strong> Performs <strong>periodic motion</strong>. The time for one complete oscillation (A → B → A) is its <strong>Time Period</strong>.'
        ],
        funFact: 'To convert km/h to m/s, multiply by 5/18! So 36 km/h = 36 × (5/18) = 10 m/s.',
        quickCheck: {
          question: 'Quick Check: A car travels 120 km in 2 hours. What is its average speed?',
          options: ['60 km/h', '240 km/h', '30 km/h', '122 km/h'],
          correct: 0,
          explanation: 'Speed = Distance ÷ Time = 120 km ÷ 2 h = 60 km/h!'
        }
      },
      {
        id: 'mt-story-2',
        title: '2. Reading Distance-Time Graphs',
        badge: 'Lesson 3 • Motion Graphs',
        customSvg: `
          <svg viewBox="0 0 380 180" style="width:100%;max-height:210px;background:#fff;border-radius:12px;">
            <g transform="translate(14,16)">
              <rect width="110" height="148" rx="12" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2"/>
              <text x="55" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">Constant Speed</text>
              <line x1="22" y1="114" x2="92" y2="114" stroke="#334155" stroke-width="2"/>
              <line x1="22" y1="114" x2="22" y2="42" stroke="#334155" stroke-width="2"/>
              <line x1="22" y1="114" x2="86" y2="48" stroke="#0284c7" stroke-width="3.5"/>
              <text x="55" y="136" text-anchor="middle" font-size="9.5" font-weight="700" fill="#075985">Straight Slope</text>
            </g>
            <g transform="translate(135,16)">
              <rect width="110" height="148" rx="12" fill="#fef3c7" stroke="#fcd34d" stroke-width="2"/>
              <text x="55" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">Object at Rest</text>
              <line x1="22" y1="114" x2="92" y2="114" stroke="#334155" stroke-width="2"/>
              <line x1="22" y1="114" x2="22" y2="42" stroke="#334155" stroke-width="2"/>
              <line x1="22" y1="76" x2="88" y2="76" stroke="#d97706" stroke-width="3.5"/>
              <text x="55" y="136" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Flat Horizontal Line</text>
            </g>
            <g transform="translate(256,16)">
              <rect width="110" height="148" rx="12" fill="#f3e8ff" stroke="#d8b4fe" stroke-width="2"/>
              <text x="55" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6b21a8">Non-Uniform</text>
              <line x1="22" y1="114" x2="92" y2="114" stroke="#334155" stroke-width="2"/>
              <line x1="22" y1="114" x2="22" y2="42" stroke="#334155" stroke-width="2"/>
              <path d="M22 114 Q58 106 86 44" fill="none" stroke="#9333ea" stroke-width="3.5"/>
              <text x="55" y="136" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6b21a8">Curved Line</text>
            </g>
          </svg>
        `,
        caption: 'The shape and steepness (slope) of a distance-time graph tell the whole story of a journey!',
        lead: 'A distance-time graph lets you spot speed, stops, and acceleration at a single glance.',
        points: [
          '<strong>Axes Rule:</strong> Always plot <strong>Time</strong> on the horizontal X-axis and <strong>Distance</strong> on the vertical Y-axis.',
          '<strong>Steeper Slope = Faster Speed:</strong> If Car A’s line is steeper than Car B’s line, Car A is moving faster!',
          '<strong>Horizontal Flat Line:</strong> Distance stays constant while time passes → the object is <strong>stopped (at rest)</strong>.',
          '<strong>Curved Line:</strong> Speed is changing → <strong>non-uniform motion</strong>.'
        ],
        funFact: 'The slope of a distance-time graph equals Distance ÷ Time — which is literally the Speed!',
        quickCheck: {
          question: 'Quick Check: On a distance-time graph, two cars have straight lines. Car A’s line is steeper than Car B’s. Which car is faster?',
          options: ['Car A', 'Car B', 'Both have equal speed', 'Car A is stopped'],
          correct: 0,
          explanation: 'A steeper slope on a distance-time graph means more distance covered per second — so Car A is faster!'
        }
      }
    ],
    level1: [
      { num: 1, topic: 'Speed', q: 'The basic SI unit of speed is', options: ['km/min', 'm/min', 'km/h', 'm/s'], answer: 3, explanation: 'Metre per second (m/s) is the SI unit of speed.' },
      { num: 2, topic: 'Instruments', q: 'Which instrument in a car measures the total distance travelled?', options: ['Speedometer', 'Odometer', 'Ammeter', 'Thermometer'], answer: 1, explanation: 'An odometer records total distance; a speedometer shows speed.' },
      { num: 3, topic: 'Numerical', q: 'A bicycle covers 100 m in 20 seconds. Its speed is', options: ['5 m/s', '2000 m/s', '0.2 m/s', '20 m/s'], answer: 0, explanation: 'Speed = 100 m ÷ 20 s = 5 m/s!' },
      { num: 4, topic: 'Pendulum', q: 'The time taken by a simple pendulum to complete one oscillation is called its', options: ['Frequency', 'Speed', 'Time period', 'Amplitude'], answer: 2, explanation: 'Time period is the time for one complete to-and-fro swing.' },
      { num: 5, topic: 'Graphs', q: 'The distance-time graph of an object moving with constant (uniform) speed is a', options: ['Curved line', 'Straight inclined line', 'Zig-zag line', 'Circle'], answer: 1, explanation: 'Equal distances in equal times produce a straight slanted line!' },
      { num: 6, topic: 'Motion', q: 'The motion of a simple pendulum is an example of', options: ['Periodic motion', 'Random motion', 'Rectilinear motion', 'Non-uniform motion'], answer: 0, explanation: 'A pendulum repeats its swing at regular intervals — periodic motion.' },
      { num: 7, topic: 'Numerical', q: 'A pendulum takes 40 seconds to complete 20 oscillations. What is its time period?', options: ['0.5 s', '2 s', '20 s', '800 s'], answer: 1, explanation: 'Time period = Total time ÷ Number of oscillations = 40 s ÷ 20 = 2 seconds!' },
      { num: 8, topic: 'Graphs', q: 'On a distance-time graph, a horizontal line parallel to the time axis means the object is', options: ['Moving very fast', 'At rest (stopped)', 'Speeding up', 'Moving backward'], answer: 1, explanation: 'Distance does not change as time passes, so the object is at rest!' }
    ],
    level2: [
      { num: 1, topic: 'Unit Conversion', q: 'Convert a speed of 72 km/h into m/s. (Hint: multiply by 5/18)', options: ['10 m/s', '15 m/s', '20 m/s', '25 m/s'], answer: 2, explanation: '72 × (5 / 18) = 4 × 5 = 20 m/s!' },
      { num: 2, topic: 'Numerical', q: 'A train travels at a constant speed of 90 km/h. How far will it travel in 20 minutes?', options: ['18 km', '30 km', '45 km', '60 km'], answer: 1, explanation: '20 minutes = 1/3 hour. Distance = Speed × Time = 90 × (1/3) = 30 km!' },
      { num: 3, topic: 'Numerical', q: 'A runner covers 15 m/s. What is this speed in km/h? (Hint: multiply by 18/5)', options: ['36 km/h', '45 km/h', '54 km/h', '60 km/h'], answer: 2, explanation: '15 × (18 / 5) = 3 × 18 = 54 km/h!' },
      { num: 4, topic: 'Pendulum', q: 'If you increase the length of a simple pendulum’s string, its time period will', options: ['Increase (swings slower)', 'Decrease (swings faster)', 'Remain exactly the same', 'Become zero'], answer: 0, explanation: 'A longer pendulum takes more time to complete one full swing, so its time period increases!' },
      { num: 5, topic: 'Assertion & Reason', q: 'Assertion (A): A steeper straight line on a distance-time graph represents a higher speed.\nReason (R): Speed is equal to Distance divided by Time (the slope of the graph).', options: ['Both A and R are true & R explains A', 'Both A and R are true but R does not explain A', 'A is true but R is false', 'A is false but R is true'], answer: 0, explanation: 'Both A and R are true, and R directly explains why a steeper slope means greater speed!' },
      { num: 6, topic: 'Odometer Reading', q: 'A car’s odometer reads 12,450 km at 9:00 AM and 12,600 km at 11:30 AM. What was its average speed?', options: ['50 km/h', '60 km/h', '75 km/h', '150 km/h'], answer: 1, explanation: 'Distance = 12,600 − 12,450 = 150 km. Time = 2.5 hours. Speed = 150 ÷ 2.5 = 60 km/h!' }
    ]
  },

  {
    id: 'measurement',
    title: 'Measurement',
    subtitle: 'SI Units, Accuracy, Parallax Error & Conversions',
    icon: '📏',
    accent: '#10b981',
    soft: '#d1fae5',
    badge: 'Complete Chapter • 14 MCQs',
    description:
      'Learn why scientists worldwide use SI Units, master length/mass/time conversions, and avoid parallax errors like a pro!',
    stories: [
      {
        id: 'ms-story-1',
        title: '1. SI Units & Accurate Measurement',
        badge: 'Lesson 4 • Scientific Measurement',
        customSvg: `
          <svg viewBox="0 0 380 180" style="width:100%;max-height:210px;background:#fff;border-radius:12px;">
            <rect x="20" y="20" width="340" height="72" rx="12" fill="#d1fae5" stroke="#6ee7b7" stroke-width="2"/>
            <text x="190" y="46" text-anchor="middle" font-size="13" font-weight="800" fill="#065f46">Standard SI Base Units</text>
            <text x="76" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">Length: m</text>
            <text x="190" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">Mass: kg</text>
            <text x="304" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">Time: s</text>
            <!-- Ruler -->
            <rect x="30" y="112" width="320" height="44" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
            <line x1="60" y1="112" x2="60" y2="136" stroke="#78350f" stroke-width="2"/>
            <line x1="120" y1="112" x2="120" y2="136" stroke="#78350f" stroke-width="2"/>
            <line x1="180" y1="112" x2="180" y2="136" stroke="#78350f" stroke-width="2"/>
            <line x1="240" y1="112" x2="240" y2="136" stroke="#78350f" stroke-width="2"/>
            <line x1="300" y1="112" x2="300" y2="136" stroke="#78350f" stroke-width="2"/>
            <text x="60" y="150" text-anchor="middle" font-size="10" font-weight="800">0 cm</text>
            <text x="120" y="150" text-anchor="middle" font-size="10" font-weight="800">1 cm</text>
            <text x="180" y="150" text-anchor="middle" font-size="10" font-weight="800">2 cm</text>
            <text x="240" y="150" text-anchor="middle" font-size="10" font-weight="800">3 cm</text>
            <text x="300" y="150" text-anchor="middle" font-size="10" font-weight="800">4 cm</text>
          </svg>
        `,
        caption: 'Standard SI units keep measurements uniform across the entire world!',
        lead: 'Measurement is comparing an unknown quantity with a known fixed standard called a unit.',
        points: [
          '<strong>Why Standard Units?</strong> Handspans and footsteps vary from person to person — so scientists use the <strong>SI System</strong>!',
          '<strong>Key SI Units:</strong> Length = <strong>metre (m)</strong>, Mass = <strong>kilogram (kg)</strong>, Time = <strong>second (s)</strong>, Electric Current = <strong>ampere (A)</strong>.',
          '<strong>Length Conversions:</strong> 1 km = 1000 m | 1 m = 100 cm | 1 cm = 10 mm.',
          '<strong>Avoiding Parallax Error:</strong> Always place your eye <strong>vertically above</strong> the mark you are reading on a ruler!'
        ],
        funFact: 'If the zero mark of your ruler is broken, you can still measure accurately — start at 1.0 cm and subtract 1.0 cm from the final reading!',
        quickCheck: {
          question: 'Quick Check: How many millimetres (mm) are there in 5 centimetres (cm)?',
          options: ['50 mm', '500 mm', '0.5 mm', '15 mm'],
          correct: 0,
          explanation: 'Since 1 cm = 10 mm, 5 cm = 5 × 10 = 50 mm!'
        }
      },
      {
        id: 'ms-story-2',
        title: '2. Area, Volume & Curved Lengths',
        badge: 'Lesson 4 • Practical Measurement',
        customSvg: `
          <svg viewBox="0 0 380 180" style="width:100%;max-height:210px;background:#fff;border-radius:12px;">
            <g transform="translate(16,18)">
              <rect width="164" height="144" rx="14" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"/>
              <text x="82" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">Curved Line (Thread)</text>
              <path d="M26 88 Q55 46 82 88 T138 88" fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>
              <circle cx="26" cy="88" r="4" fill="#047857"/><circle cx="138" cy="88" r="4" fill="#047857"/>
              <text x="82" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">Trace with thread → lay on ruler</text>
            </g>
            <g transform="translate(200,18)">
              <rect width="164" height="144" rx="14" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
              <text x="82" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">Volume of Irregular Solid</text>
              <rect x="56" y="42" width="52" height="72" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
              <rect x="58" y="72" width="48" height="40" fill="#60a5fa" opacity="0.65"/>
              <circle cx="82" cy="96" r="10" fill="#64748b"/>
              <text x="82" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">V = V₂ − V₁ (Displacement)</text>
            </g>
          </svg>
        `,
        caption: 'Use a thread for curved lines and water displacement in a measuring cylinder for irregular solids!',
        lead: 'Not everything is a straight box! Physicists have clever tricks for curved lines and irregular objects.',
        points: [
          '<strong>Curved Line Length:</strong> Place a non-stretchable <strong>thread</strong> along the curve, mark the ends, then straighten it against a metre scale.',
          '<strong>Area of Irregular Shape (like a leaf):</strong> Trace it on a <strong>graph paper</strong> (1 cm² squares) and count full squares + squares more than half filled!',
          '<strong>Volume of Irregular Solid (like a stone):</strong> Drop it in a measuring cylinder with water. <strong>Volume = Final water level (V₂) − Initial level (V₁)</strong>.',
          '<strong>SI Units:</strong> Area = <strong>m²</strong> | Volume = <strong>m³</strong> (1 litre = 1000 mL = 1000 cm³).'
        ],
        funFact: 'Archimedes famously discovered water displacement while stepping into a bathtub and shouted "Eureka!"',
        quickCheck: {
          question: 'Quick Check: Water in a measuring cylinder is at 40 mL. When a stone is dropped in, it rises to 65 mL. What is the stone’s volume?',
          options: ['105 mL', '25 cm³', '40 cm³', '65 cm³'],
          correct: 1,
          explanation: 'Volume = V₂ − V₁ = 65 mL − 40 mL = 25 mL = 25 cm³!'
        }
      }
    ],
    level1: [
      { num: 1, topic: 'SI Units', q: 'The SI unit of length is', options: ['Centimetre', 'Kilometre', 'Metre', 'Millimetre'], answer: 2, explanation: 'Metre (m) is the SI unit of length.' },
      { num: 2, topic: 'SI Units', q: 'The SI unit of mass is', options: ['Gram', 'Kilogram', 'Milligram', 'Tonne'], answer: 1, explanation: 'Kilogram (kg) is the SI unit of mass.' },
      { num: 3, topic: 'Conversions', q: '2.5 kilometres is equal to how many metres?', options: ['25 m', '250 m', '2500 m', '25000 m'], answer: 2, explanation: '1 km = 1000 m, so 2.5 × 1000 = 2500 m!' },
      { num: 4, topic: 'Accuracy', q: 'To avoid parallax error while reading a scale, your eye must be placed', options: ['To the left of the mark', 'To the right of the mark', 'Vertically above the mark', 'Below the scale'], answer: 2, explanation: 'Looking straight down (vertically above) avoids any apparent shift in reading.' },
      { num: 5, topic: 'Ruler Reading', q: 'One end of a pencil is at 2.0 cm and the other end is at 14.5 cm on a ruler. What is its length?', options: ['16.5 cm', '14.5 cm', '12.5 cm', '12.0 cm'], answer: 2, explanation: 'Length = Final reading − Initial reading = 14.5 − 2.0 = 12.5 cm!' },
      { num: 6, topic: 'Units', q: 'Which of the following is NOT a standard unit of length?', options: ['Metre', 'Centimetre', 'Cubit / Handspan', 'Kilometre'], answer: 2, explanation: 'A cubit or handspan varies from person to person, so it is non-standard.' },
      { num: 7, topic: 'Time', q: 'The SI unit of time is', options: ['Hour', 'Minute', 'Second', 'Day'], answer: 2, explanation: 'Second (s) is the SI unit of time.' },
      { num: 8, topic: 'Area & Volume', q: 'The SI unit of area is', options: ['m', 'm²', 'm³', 'cm'], answer: 1, explanation: 'Area = length × breadth, so its SI unit is square metre (m²).' }
    ],
    level2: [
      { num: 1, topic: 'Curved Length', q: 'Which tool combination is best for measuring the length of a curved line on a map?', options: ['Only a rigid wooden ruler', 'A thread and a ruler', 'A beam balance', 'A thermometer'], answer: 1, explanation: 'Trace the curved line with a thread, mark the ends, and measure the straightened thread on a ruler!' },
      { num: 2, topic: 'Water Displacement', q: 'A measuring cylinder has 50 mL of water. After immersing a metal key, the level rises to 68 mL. What is the volume of the key?', options: ['18 cm³', '118 cm³', '50 cm³', '34 cm³'], answer: 0, explanation: 'Volume = 68 − 50 = 18 mL, and 1 mL = 1 cm³, so the volume is 18 cm³!' },
      { num: 3, topic: 'Conversions', q: 'How many centimetres are in 3.2 metres?', options: ['32 cm', '320 cm', '3200 cm', '0.32 cm'], answer: 1, explanation: '1 m = 100 cm, so 3.2 × 100 = 320 cm!' },
      { num: 4, topic: 'Volume Units', q: '1 litre of water is equal to how many cubic centimetres (cm³)?', options: ['10 cm³', '100 cm³', '1000 cm³', '10000 cm³'], answer: 2, explanation: '1 litre = 1000 mL = 1000 cm³!' },
      { num: 5, topic: 'Broken Ruler', q: 'A student measures a ribbon using a broken ruler from the 3.5 cm mark to the 19.0 cm mark. What is the true length of the ribbon?', options: ['19.0 cm', '22.5 cm', '15.5 cm', '16.5 cm'], answer: 2, explanation: 'True length = 19.0 cm − 3.5 cm = 15.5 cm!' },
      { num: 6, topic: 'Assertion & Reason', q: 'Assertion (A): Scientists around the world use the SI system of units.\nReason (R): Non-standard units like handspan vary from person to person.', options: ['Both A and R are true & R explains A', 'Both A and R are true but R does not explain A', 'A is true but R is false', 'A is false but R is true'], answer: 0, explanation: 'Both A and R are true! Because body-based units vary, a universal standard (SI) ensures consistent measurements everywhere.' }
    ]
  }
];
