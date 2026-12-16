// Chapter 03: Electric Current — Foundation Class VII Physics
// Built directly from the uploaded textbook pages (Pages 61–80)

window.ELECTRIC_CURRENT_DATA = {
  id: 'electric-current',
  title: 'Electric Current',
  subtitle: 'Circuits, Heating, Magnetic & Chemical Effects',
  icon: '⚡',
  accent: '#4f46e5',
  soft: '#eef2ff',
  badge: 'Full Textbook Edition • 67 MCQs',
  featured: true,
  description:
    'Explore atoms, circuits, symbols, tungsten bulbs, safety fuses, electromagnets, electric bells, and cells with custom illustrations, live labs, and all Level I & II textbook quizzes!',

  stories: [
    {
      id: 'ec-story-1',
      title: '1. Atoms, Charge & Electric Current',
      badge: 'Pages 61–62 • Fundamentals',
      image: 'assets/electric-circuit.jpg',
      caption: 'Left: Electrons orbiting an atom’s nucleus. Right: Electric charges flowing through a closed circuit to light a bulb.',
      lead:
        'Everything around you is made of tiny particles called atoms. Electricity comes from the movement of tiny charged particles inside those atoms!',
      points: [
        '<strong>Inside an Atom:</strong> The centre (nucleus) has positive <strong>protons</strong> and neutral <strong>neutrons</strong>. Negative <strong>electrons</strong> orbit around the nucleus.',
        '<strong>Electric Charge (Q):</strong> Measured in <strong>Coulomb (C)</strong>. 1 Coulomb ≈ charge of 6.242 × 10¹⁸ electrons!',
        '<strong>Electric Current (I):</strong> The flow of electric charges per unit time. Formula: <strong>I = Q / t</strong> (Current = Charge ÷ Time).',
        '<strong>SI Unit:</strong> The SI unit of electric current is the <strong>Ampere (A)</strong> (1 Ampere = 1 Coulomb per second), measured by an <strong>Ammeter</strong>.'
      ],
      funFact:
        'In 1882, Thomas Alva Edison lit up 14,000 bulbs in New York City! Electricity arrived in India in 1899 with the first thermal power plant in Calcutta.',
      quickCheck: {
        question: 'Quick Check: If 20 C of charge flows through a wire in 4 seconds, what is the electric current (I = Q / t)?',
        options: ['5 A', '80 A', '16 A', '0.2 A'],
        correct: 0,
        explanation: 'Spot on! Using I = Q / t = 20 C ÷ 4 s = 5 Amperes (5 A).'
      }
    },
    {
      id: 'ec-story-2',
      title: '2. Electric Circuits & Symbols',
      badge: 'Pages 62–64 • Circuit Diagrams',
      customSvg: `
        <div class="symbols-grid">
          <div class="symbol-item">
            <svg viewBox="0 0 120 46"><line x1="10" y1="23" x2="52" y2="23" stroke="#1e293b" stroke-width="3"/><line x1="52" y1="6" x2="52" y2="40" stroke="#4f46e5" stroke-width="3"/><line x1="66" y1="13" x2="66" y2="33" stroke="#ef4444" stroke-width="6"/><line x1="66" y1="23" x2="110" y2="23" stroke="#1e293b" stroke-width="3"/><text x="41" y="14" font-size="11" font-weight="bold" fill="#4f46e5">+</text><text x="72" y="14" font-size="12" font-weight="bold" fill="#ef4444">−</text></svg>
            <span>Electric Cell</span>
          </div>
          <div class="symbol-item">
            <svg viewBox="0 0 120 46"><line x1="8" y1="23" x2="36" y2="23" stroke="#1e293b" stroke-width="3"/><line x1="36" y1="7" x2="36" y2="39" stroke="#4f46e5" stroke-width="3"/><line x1="48" y1="14" x2="48" y2="32" stroke="#ef4444" stroke-width="5"/><line x1="48" y1="23" x2="64" y2="23" stroke="#1e293b" stroke-width="2" stroke-dasharray="3 2"/><line x1="64" y1="7" x2="64" y2="39" stroke="#4f46e5" stroke-width="3"/><line x1="76" y1="14" x2="76" y2="32" stroke="#ef4444" stroke-width="5"/><line x1="76" y1="23" x2="112" y2="23" stroke="#1e293b" stroke-width="3"/></svg>
            <span>Battery (2+ Cells)</span>
          </div>
          <div class="symbol-item">
            <svg viewBox="0 0 120 46"><line x1="10" y1="28" x2="42" y2="28" stroke="#1e293b" stroke-width="3"/><circle cx="44" cy="28" r="4" fill="#fff" stroke="#1e293b" stroke-width="2.5"/><line x1="47" y1="26" x2="76" y2="11" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/><circle cx="78" cy="28" r="4" fill="#fff" stroke="#1e293b" stroke-width="2.5"/><line x1="82" y1="28" x2="110" y2="28" stroke="#1e293b" stroke-width="3"/></svg>
            <span>Switch (Open / OFF)</span>
          </div>
          <div class="symbol-item">
            <svg viewBox="0 0 120 46"><line x1="10" y1="28" x2="42" y2="28" stroke="#1e293b" stroke-width="3"/><circle cx="44" cy="28" r="4" fill="#10b981" stroke="#065f46" stroke-width="2"/><line x1="48" y1="28" x2="74" y2="28" stroke="#10b981" stroke-width="3.5"/><circle cx="78" cy="28" r="4" fill="#10b981" stroke="#065f46" stroke-width="2"/><line x1="82" y1="28" x2="110" y2="28" stroke="#1e293b" stroke-width="3"/></svg>
            <span>Switch (Closed / ON)</span>
          </div>
          <div class="symbol-item">
            <svg viewBox="0 0 120 46"><line x1="10" y1="23" x2="44" y2="23" stroke="#1e293b" stroke-width="3"/><circle cx="60" cy="23" r="16" fill="#fef3c7" stroke="#f59e0b" stroke-width="3"/><line x1="49" y1="12" x2="71" y2="34" stroke="#b45309" stroke-width="2.5"/><line x1="71" y1="12" x2="49" y2="34" stroke="#b45309" stroke-width="2.5"/><line x1="76" y1="23" x2="110" y2="23" stroke="#1e293b" stroke-width="3"/></svg>
            <span>Electric Bulb</span>
          </div>
          <div class="symbol-item">
            <svg viewBox="0 0 120 46"><line x1="10" y1="23" x2="110" y2="23" stroke="#0ea5e9" stroke-width="4" stroke-linecap="round"/></svg>
            <span>Connecting Wire</span>
          </div>
        </div>
      `,
      caption: 'Standard circuit symbols make drawing electrical circuits fast, universal, and easy to read.',
      lead:
        'An electrical circuit is the closed path through which electric current travels from the positive (+) terminal of a cell to its negative (−) terminal.',
      points: [
        '<strong>Conductors vs Insulators:</strong> Conductors (like copper, iron) allow current to flow easily. Insulators (plastic, rubber, wood) block current.',
        '<strong>Closed Circuit:</strong> Switch is ON (closed) and the path is complete — current flows continuously and the bulb glows!',
        '<strong>Open Circuit:</strong> Switch is OFF (open) or a wire is broken — no current flows.',
        '<strong>Battery Connection Rule:</strong> Always connect the <strong>positive (+)</strong> terminal of one cell to the <strong>negative (−)</strong> terminal of the next!'
      ],
      funFact:
        'In a cell symbol, the LONGER thin line is always Positive (+) and the SHORTER thick line is Negative (−). Remember: "Long = Plus, Short = Minus"!',
      quickCheck: {
        question: 'Quick Check: Which everyday object can be used to make a working switch in a simple circuit?',
        options: ['Wooden stick', 'Iron safety pin', 'Plastic straw', 'Paper strip'],
        correct: 1,
        explanation: 'An iron safety pin is a metallic conductor, so it lets current pass when closed!'
      }
    },
    {
      id: 'ec-story-3',
      title: '3. Heating Effect & Safety Fuse',
      badge: 'Pages 64–65 • Effect I',
      customSvg: `
        <svg viewBox="0 0 420 220" style="width:100%;max-height:260px;background:#fff;border-radius:12px;">
          <!-- Bulb -->
          <g transform="translate(22, 18)">
            <rect x="0" y="0" width="114" height="184" rx="14" fill="#fffbeb" stroke="#fde68a" stroke-width="2"/>
            <circle cx="57" cy="68" r="34" fill="#fef08a" stroke="#f59e0b" stroke-width="3"/>
            <path d="M44 82 L49 58 L54 70 L59 58 L64 70 L69 58 L70 82" fill="none" stroke="#ea580c" stroke-width="2.5" stroke-linejoin="round"/>
            <rect x="44" y="100" width="26" height="22" rx="4" fill="#94a3b8"/>
            <line x1="44" y1="107" x2="70" y2="107" stroke="#475569" stroke-width="2"/>
            <line x1="44" y1="114" x2="70" y2="114" stroke="#475569" stroke-width="2"/>
            <text x="57" y="148" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">Tungsten Bulb</text>
            <text x="57" y="165" text-anchor="middle" font-size="10.5" fill="#b45309">High melting point</text>
          </g>
          <!-- Heater -->
          <g transform="translate(153, 18)">
            <rect x="0" y="0" width="114" height="184" rx="14" fill="#fff1f2" stroke="#fecdd3" stroke-width="2"/>
            <circle cx="57" cy="70" r="36" fill="#ffe4e6" stroke="#fb7185" stroke-width="2.5"/>
            <path d="M36 70 C36 52, 78 52, 78 70 C78 86, 44 86, 44 70 C44 60, 70 60, 70 70 C70 77, 52 77, 52 70" fill="none" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
            <text x="57" y="148" text-anchor="middle" font-size="13" font-weight="800" fill="#9f1239">Nichrome Heater</text>
            <text x="57" y="165" text-anchor="middle" font-size="10.5" fill="#be123c">Glows red-hot</text>
          </g>
          <!-- Fuse -->
          <g transform="translate(284, 18)">
            <rect x="0" y="0" width="114" height="184" rx="14" fill="#f0f9ff" stroke="#bae6fd" stroke-width="2"/>
            <rect x="18" y="54" width="22" height="32" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
            <rect x="74" y="54" width="22" height="32" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
            <rect x="40" y="58" width="34" height="24" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
            <line x1="40" y1="70" x2="74" y2="70" stroke="#f97316" stroke-width="2.5" stroke-dasharray="4 2"/>
            <text x="57" y="148" text-anchor="middle" font-size="13" font-weight="800" fill="#075985">Safety Fuse</text>
            <text x="57" y="165" text-anchor="middle" font-size="10.5" fill="#0369a1">Melts on excess I</text>
          </g>
        </svg>
      `,
      caption: 'Three heroes of the Heating Effect: Tungsten filament bulbs, Nichrome heaters, and Lead-Tin safety fuses.',
      lead:
        'When electric current passes through a wire, the wire heats up! The amount of heat depends on the wire’s material, length, and thickness.',
      points: [
        '<strong>Electric Heater & Iron:</strong> Uses a coil of <strong>nichrome</strong> wire that becomes red-hot to warm rooms, cook food, or press clothes.',
        '<strong>Electric Bulb:</strong> Uses a thin <strong>tungsten</strong> filament that heats up to <strong>2500°C</strong> and glows white-hot! Tungsten has a very high melting point, and inert gas (argon/nitrogen) stops it from burning out.',
        '<strong>Electric Fuse (Safety Hero!):</strong> A thin wire of <strong>lead and tin</strong> with a <strong>low melting point</strong> inside a porcelain holder. When too much current flows, it melts and breaks the circuit to prevent fires!'
      ],
      funFact:
        'Modern homes also use MCBs (Miniature Circuit Breakers) — automatic switches that flip OFF when current gets too high, and you can simply flip them back ON!',
      quickCheck: {
        question: 'Quick Check: Why is tungsten chosen for an electric bulb filament?',
        options: ['It melts at very low temperature', 'It has a very high melting point', 'It is a magnetic material', 'It is an insulator'],
        correct: 1,
        explanation: 'Correct! Tungsten has an extremely high melting point so it can glow white-hot (~2500°C) without melting.'
      }
    },
    {
      id: 'ec-story-4',
      title: '4. Magnetic Effect & Electric Bell',
      badge: 'Pages 65–67 • Effect II',
      image: 'assets/magnetic-effect.jpg',
      caption: 'Left: A coil wrapped around an iron nail turns into an electromagnet. Right: Inside a ringing Electric Bell.',
      lead:
        'When electric current flows through a wire, it creates a magnetic field around it! Electricity can literally make magnets on demand.',
      points: [
        '<strong>Electromagnet:</strong> A coil of wire wound around a soft iron core acts as a <strong>temporary magnet</strong> ONLY while current flows. Increase strength by adding more coil turns, more current, or a soft iron core.',
        '<strong>Electric Bell (Make-and-Break):</strong> Press switch → coil becomes an electromagnet → pulls iron armature → hammer hits gong (DING!) → circuit breaks → coil loses magnetism → armature springs back → repeats super fast!',
        '<strong>Electric Cranes:</strong> Giant electromagnets lift heavy scrap iron and drop it simply by switching the current OFF.',
        '<strong>Electric Motor:</strong> Uses the magnetic effect to convert <strong>electrical energy → mechanical energy</strong> (used in fans, mixers, washing machines).'
      ],
      funFact:
        'Try the Interactive Electric Bell Lab in the "Science Labs" tab to ring the bell yourself and watch the make-and-break cycle live!',
      quickCheck: {
        question: 'Quick Check: How long does the magnetic field of an electromagnet last?',
        options: ['Forever (permanently)', 'Only as long as electric current flows', 'For exactly 3 hours', 'Only when the switch is open'],
        correct: 1,
        explanation: 'Exactly! An electromagnet is a temporary magnet — switch off the current and its magnetism disappears.'
      }
    },
    {
      id: 'ec-story-5',
      title: '5. Chemical Effect, Cells & Batteries',
      badge: 'Pages 67–70 • Effect III',
      image: 'assets/cells-batteries.jpg',
      caption: 'Left: Cutaway of a Dry Cell (carbon rod +, zinc case −, moist paste). Right: A Voltaic Cell generating electricity from liquid electrolyte.',
      lead:
        'Passing electric current through a conducting liquid causes chemical changes (like electroplating and electrolysis). Cells use chemical reactions to produce electricity!',
      points: [
        '<strong>Cell vs Battery:</strong> A <strong>cell</strong> converts chemical energy into electrical energy. A <strong>battery</strong> is two or more cells connected together.',
        '<strong>Primary Cells (Single-Use):</strong> Chemical reaction is <strong>not reversible</strong>; cannot be recharged. Examples: <strong>Voltaic cell</strong> and <strong>Dry cell</strong>.',
        '<strong>Inside a Dry Cell:</strong> Zinc container = negative (−) terminal; central Carbon rod with brass cap = positive (+) terminal; moist ammonium chloride paste = electrolyte.',
        '<strong>Secondary Cells (Rechargeable):</strong> Chemical reaction IS reversible! Examples: <strong>Lead-acid accumulator</strong> (car battery: 6 cells × 2V = <strong>12V</strong>, uses dilute sulphuric acid H<sub>2</sub>SO<sub>4</sub>), Lithium-ion (phones/laptops), Nickel-cadmium.'
      ],
      funFact:
        'A car battery has 6 lead-acid cells connected in series! Each cell gives ~2 volts, so 6 × 2V = 12 volts total.',
      quickCheck: {
        question: 'Quick Check: In a dry cell, which part acts as the POSITIVE (+) terminal?',
        options: ['Zinc outer container', 'Central carbon rod with metal cap', 'Ammonium chloride paste', 'Plastic wrapper'],
        correct: 1,
        explanation: 'Right! The central carbon rod (topped with a metal cap) is the positive terminal, while the zinc casing is negative.'
      }
    },
    {
      id: 'ec-story-6',
      title: '6. Electrical Safety Super-Rules',
      badge: 'Page 70 • Stay Safe!',
      customSvg: `
        <svg viewBox="0 0 420 210" style="width:100%;max-height:240px;background:#fff;border-radius:12px;">
          <rect x="10" y="10" width="400" height="190" rx="16" fill="#fefce8" stroke="#fde047" stroke-width="2.5"/>
          <text x="210" y="42" text-anchor="middle" font-size="16" font-weight="800" fill="#854d0e">🛡️ 6 GOLDEN RULES OF ELECTRIC SAFETY</text>
          <g font-size="12.5" font-weight="700" fill="#1e293b">
            <rect x="26" y="58" width="175" height="36" rx="10" fill="#fff" stroke="#fca5a5" stroke-width="1.5"/>
            <text x="38" y="80">💧 No wet hands on switches</text>
            <rect x="219" y="58" width="175" height="36" rx="10" fill="#fff" stroke="#fca5a5" stroke-width="1.5"/>
            <text x="231" y="80">⚡ Never touch bare wires</text>
            <rect x="26" y="104" width="175" height="36" rx="10" fill="#fff" stroke="#fcd34d" stroke-width="1.5"/>
            <text x="38" y="126">🔌 Don't overload sockets</text>
            <rect x="219" y="104" width="175" height="36" rx="10" fill="#fff" stroke="#93c5fd" stroke-width="1.5"/>
            <text x="231" y="126">🧤 Use rubber/plastic tools</text>
            <rect x="26" y="150" width="175" height="36" rx="10" fill="#fff" stroke="#86efac" stroke-width="1.5"/>
            <text x="38" y="172">🛑 Turn OFF main switch</text>
            <rect x="219" y="150" width="175" height="36" rx="10" fill="#fff" stroke="#86efac" stroke-width="1.5"/>
            <text x="231" y="172">🛡️ Always use Fuse / MCB</text>
          </g>
        </svg>
      `,
      caption: 'Electricity is a wonderful servant, but safety rules keep you protected every day!',
      lead:
        'Following simple electrical safety habits prevents electric shocks, short circuits, and electrical fires at home.',
      points: [
        'Never touch electrical switches or appliances with <strong>wet hands</strong> — tap water conducts electricity!',
        'Never touch <strong>loose or naked wires</strong> and avoid <strong>overloading sockets</strong> with too many plugs.',
        'Always use proper <strong>insulators</strong> (rubber gloves, plastic handles) and turn OFF the <strong>main power</strong> before repairs.',
        'Install <strong>fuses and MCBs</strong> at home to automatically cut power during short circuits or overloads.'
      ],
      funFact:
        'Pure distilled water is actually a poor conductor of electricity — it is the dissolved salts and minerals in tap water that make wet hands dangerous!',
      quickCheck: {
        question: 'Quick Check: Which materials should cover the handles of electrician tools like screwdrivers?',
        options: ['Copper or iron', 'Rubber or plastic', 'Wet cloth', 'Aluminium foil'],
        correct: 1,
        explanation: 'Rubber and plastic are insulators, so they stop electric current from reaching your hand!'
      }
    }
  ],

  // ALL 30 LEVEL I TEXTBOOK QUESTIONS (Pages 71–74)
  level1: [
    {
      num: 1, topic: 'Electric Current',
      q: 'The SI unit of electric current is',
      options: ['Ohm', 'Volt', 'Coulomb', 'Ampere'],
      answer: 3,
      explanation: 'Ampere (A) is the SI unit of electric current (1 Ampere = 1 Coulomb per second).'
    },
    {
      num: 2, topic: 'Electric Current',
      q: 'Which of the following allows electric current to pass easily?',
      options: ['Plastic', 'Rubber', 'Copper', 'Wood'],
      answer: 2,
      explanation: 'Copper is a metal and an excellent conductor of electricity; plastic, rubber, and wood are insulators.'
    },
    {
      num: 3, topic: 'Electric Current',
      q: 'When electric current passes through a wire, it becomes',
      options: ['weak', 'a switch', 'hot', 'cold'],
      answer: 2,
      explanation: 'Due to the heating effect of electric current, a wire becomes hot when current flows through it.'
    },
    {
      num: 4, topic: 'Electric Current',
      q: 'Electric current is said to flow when',
      options: ['the circuit is open', 'the battery is removed', 'the circuit is complete', 'the switch is broken'],
      answer: 2,
      explanation: 'Electric current only flows when there is a complete, closed path from one terminal of the cell to the other.'
    },
    {
      num: 5, topic: 'Electric Circuit',
      q: 'The switch is in the "OFF" state. It means that',
      options: ['the circuit is open', 'the circuit is closed', 'there is a key in the circuit', 'there is no battery in the circuit'],
      answer: 0,
      explanation: 'When a switch is OFF, it breaks the path — meaning the circuit is open and no current flows.'
    },
    {
      num: 6, topic: 'Electric Circuit',
      q: 'In an electrical circuit, a switch can be made using a/an',
      options: ['iron safety pin', 'wooden stick', 'plastic wire', 'piece of paper'],
      answer: 0,
      explanation: 'Iron is a conductor, so an iron safety pin can complete or break a circuit like a switch.'
    },
    {
      num: 7, topic: 'Electric Circuit',
      q: 'A battery is represented by three continuous pairs of long and short lines. It means',
      options: ['one cell', 'three cells', 'two cells', 'four cells'],
      answer: 1,
      explanation: 'Each pair of one long line (+) and one short thick line (−) represents 1 cell, so 3 pairs = 3 cells!'
    },
    {
      num: 8, topic: 'Electric Circuit',
      q: 'In a battery',
      options: ['there are only two cells', 'positive terminal is connected to positive terminal', 'there are two or more cells', 'there is only one cell'],
      answer: 2,
      explanation: 'A battery is a combination of two or more cells connected together (+ terminal to − terminal).'
    },
    {
      num: 9, topic: 'Electric Circuit',
      q: 'The symbol for an electric cell is',
      options: ['two parallel lines of same thickness', 'two parallel lines of same size', 'two lines cutting each other', 'a longer line followed by a shorter thick line'],
      answer: 3,
      explanation: 'An electric cell symbol has a longer thin line (positive +) and a shorter thick line (negative −).'
    },
    {
      num: 10, topic: 'Electric Circuit',
      q: 'Connected cells are kept in a device known as',
      options: ['cell carrier', 'electric holder', 'battery carrier', 'cell holder'],
      answer: 3,
      explanation: 'A cell holder holds cells tightly in place and connects their terminals properly.'
    },
    {
      num: 11, topic: 'Electric Circuit',
      q: 'Which of the given symbols represents an electric bulb?',
      diagramSvg: `
        <svg viewBox="0 0 380 85" style="width:100%;max-width:380px;">
          <g transform="translate(8,8)"><rect width="80" height="68" rx="8" fill="#fff" stroke="#cbd5e1"/><text x="40" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#4f46e5">A</text><line x1="12" y1="45" x2="28" y2="45" stroke="#1e293b" stroke-width="2.5"/><circle cx="30" cy="45" r="3" fill="#fff" stroke="#1e293b" stroke-width="2"/><line x1="32" y1="43" x2="50" y2="30" stroke="#1e293b" stroke-width="2.5"/><circle cx="52" cy="45" r="3" fill="#fff" stroke="#1e293b" stroke-width="2"/><line x1="55" y1="45" x2="68" y2="45" stroke="#1e293b" stroke-width="2.5"/></g>
          <g transform="translate(102,8)"><rect width="80" height="68" rx="8" fill="#fff" stroke="#cbd5e1"/><text x="40" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#4f46e5">B</text><line x1="10" y1="43" x2="26" y2="43" stroke="#1e293b" stroke-width="2.5"/><circle cx="40" cy="43" r="14" fill="#fef3c7" stroke="#1e293b" stroke-width="2.5"/><line x1="30" y1="33" x2="50" y2="53" stroke="#1e293b" stroke-width="2"/><line x1="50" y1="33" x2="30" y2="53" stroke="#1e293b" stroke-width="2"/><line x1="54" y1="43" x2="70" y2="43" stroke="#1e293b" stroke-width="2.5"/></g>
          <g transform="translate(196,8)"><rect width="80" height="68" rx="8" fill="#fff" stroke="#cbd5e1"/><text x="40" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#4f46e5">C</text><line x1="10" y1="43" x2="26" y2="43" stroke="#1e293b" stroke-width="2.5"/><circle cx="40" cy="43" r="14" fill="#fff" stroke="#1e293b" stroke-width="2.5"/><text x="40" y="48" text-anchor="middle" font-size="14" font-weight="800">A</text><line x1="54" y1="43" x2="70" y2="43" stroke="#1e293b" stroke-width="2.5"/></g>
          <g transform="translate(290,8)"><rect width="80" height="68" rx="8" fill="#fff" stroke="#cbd5e1"/><text x="40" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#4f46e5">D</text><polyline points="10,43 22,43 26,33 34,53 42,33 50,53 54,43 70,43" fill="none" stroke="#1e293b" stroke-width="2.5"/></g>
        </svg>
      `,
      options: ['Symbol A (Open Switch)', 'Symbol B (Circle with X)', 'Symbol C (Ammeter)', 'Symbol D (Resistor)'],
      answer: 1,
      explanation: 'Symbol B (a circle with an X inside) represents an electric bulb! A is an open switch, C is an ammeter, and D is a resistor.'
    },
    {
      num: 12, topic: 'Electric Circuit',
      q: 'If a battery consists of three cells, it is represented by',
      options: ['six long parallel lines', 'six short parallel lines', 'three pairs of long and short lines', 'four pairs of long and short lines'],
      answer: 2,
      explanation: 'Three cells in series are drawn as three pairs of long (+) and short thick (−) parallel lines.'
    },
    {
      num: 13, topic: 'Electric Circuit • NSTSE',
      q: 'Identify a device used to measure electric current in a circuit.',
      options: ['Speedometer', 'Ammeter', 'Voltameter', 'All of the above'],
      answer: 1,
      explanation: 'An Ammeter measures electric current in Amperes!'
    },
    {
      num: 14, topic: 'Electric Circuit • NSTSE',
      q: '4 cells are fixed on a board as shown (cap = +, flat = −). How should you connect the terminals with wires to make a battery of 4 cells?',
      diagramSvg: `
        <svg viewBox="0 0 340 120" style="width:100%;max-width:340px;">
          <!-- Cell 1: Top A(+), Bottom P(-) -->
          <g transform="translate(30,15)">
            <text x="20" y="8" text-anchor="middle" font-size="12" font-weight="800" fill="#4f46e5">A (+)</text>
            <rect x="13" y="14" width="14" height="6" rx="2" fill="#f59e0b"/>
            <rect x="6" y="20" width="28" height="62" rx="4" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
            <text x="20" y="55" text-anchor="middle" font-size="11" font-weight="700">Cell 1</text>
            <text x="20" y="98" text-anchor="middle" font-size="12" font-weight="800" fill="#ef4444">P (−)</text>
          </g>
          <!-- Cell 2: Top B(-), Bottom Q(+) -->
          <g transform="translate(110,15)">
            <text x="20" y="8" text-anchor="middle" font-size="12" font-weight="800" fill="#ef4444">B (−)</text>
            <rect x="6" y="20" width="28" height="62" rx="4" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
            <rect x="13" y="82" width="14" height="6" rx="2" fill="#f59e0b"/>
            <text x="20" y="55" text-anchor="middle" font-size="11" font-weight="700">Cell 2</text>
            <text x="20" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#4f46e5">Q (+)</text>
          </g>
          <!-- Cell 3: Top C(+), Bottom R(-) -->
          <g transform="translate(190,15)">
            <text x="20" y="8" text-anchor="middle" font-size="12" font-weight="800" fill="#4f46e5">C (+)</text>
            <rect x="13" y="14" width="14" height="6" rx="2" fill="#f59e0b"/>
            <rect x="6" y="20" width="28" height="62" rx="4" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
            <text x="20" y="55" text-anchor="middle" font-size="11" font-weight="700">Cell 3</text>
            <text x="20" y="98" text-anchor="middle" font-size="12" font-weight="800" fill="#ef4444">R (−)</text>
          </g>
          <!-- Cell 4: Top D(+), Bottom S(-) -->
          <g transform="translate(270,15)">
            <text x="20" y="8" text-anchor="middle" font-size="12" font-weight="800" fill="#4f46e5">D (+)</text>
            <rect x="13" y="14" width="14" height="6" rx="2" fill="#f59e0b"/>
            <rect x="6" y="20" width="28" height="62" rx="4" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
            <text x="20" y="55" text-anchor="middle" font-size="11" font-weight="700">Cell 4</text>
            <text x="20" y="98" text-anchor="middle" font-size="12" font-weight="800" fill="#ef4444">S (−)</text>
          </g>
        </svg>
      `,
      options: ['A–Q, C–D, D–P', 'P–B, R–S, Q–C', 'A–B, Q–R, C–S', 'A–B, Q–R, C–D'],
      answer: 2,
      explanation: 'Connect + to − every time! A(+) to B(−), Q(+) to R(−), and C(+) to S(−). That leaves P(−) and D(+) as the battery ends!'
    },
    {
      num: 15, topic: 'Electric Circuit • NSTSE',
      q: 'In which of the following circuits will the bulb or the bulbs glow the brightest?',
      options: [
        'A simple circuit with one bulb and one cell',
        'A simple circuit with one bulb and two cells',
        'A simple circuit with two bulbs and one cell',
        'A simple circuit with two bulbs and two cells'
      ],
      answer: 1,
      explanation: 'Two cells give double the voltage to a single bulb, pushing more current through it so it glows brightest!'
    },
    {
      num: 16, topic: 'Heating Effect',
      q: 'In addition to light, an electric bulb also produces',
      options: ['heat', 'sound', 'chemical effect', 'coolness'],
      answer: 0,
      explanation: 'An incandescent bulb glows because its filament gets super hot, producing both light and heat.'
    },
    {
      num: 17, topic: 'Heating Effect',
      q: 'When electric current passes through the filament of a bulb, it glows due to',
      options: ['chemical effect', 'heating effect', 'magnetic effect', 'lightning effect'],
      answer: 1,
      explanation: 'Current heats the thin tungsten filament to ~2500°C until it glows white-hot — that is the heating effect!'
    },
    {
      num: 18, topic: 'Heating Effect',
      q: 'The filament of an electric bulb is made of',
      options: ['Copper', 'Tungsten', 'Aluminium', 'Iron'],
      answer: 1,
      explanation: 'Tungsten is used because it has a very high melting point and can glow brightly without melting.'
    },
    {
      num: 19, topic: 'Heating Effect',
      q: 'An electric iron works on the principle of',
      options: ['magnetic effect', 'chemical effect', 'heating effect', 'light effect'],
      answer: 2,
      explanation: 'An electric iron uses a heating coil inside to become hot and press clothes — the heating effect of electric current.'
    },
    {
      num: 20, topic: 'Magnetic Effect',
      q: 'An electric bell',
      options: ['has filament', 'has an electromagnet', 'works on heating effect', 'is used as a switch'],
      answer: 1,
      explanation: 'An electric bell uses an electromagnet that pulls the iron armature and hammer to strike the gong.'
    },
    {
      num: 21, topic: 'Magnetic Effect',
      q: 'Electromagnets are used to',
      options: ['separate magnetic materials from junk', 'increase cell strength', 'act as electric fuse', 'glow like bulb'],
      answer: 0,
      explanation: 'Electric cranes use powerful electromagnets to attract and lift magnetic scrap iron from junk!'
    },
    {
      num: 22, topic: 'Chemical Effect',
      q: 'Ammonium chloride in a dry cell is',
      options: ['a paste', 'liquid', 'solid', 'gas'],
      answer: 0,
      explanation: 'A dry cell is called "dry" because its electrolyte (ammonium chloride) is a thick moist paste, not a spillable liquid.'
    },
    {
      num: 23, topic: 'Chemical Effect',
      q: 'In a dry cell, the carbon rod works as',
      options: ['positive terminal', 'negative terminal', 'neutral terminal', 'none'],
      answer: 0,
      explanation: 'The central carbon rod with the brass metal cap is the positive (+) terminal; the zinc casing is negative (−).'
    },
    {
      num: 24, topic: 'Chemical Effect',
      q: 'Which of the following is a secondary cell?',
      options: ['Voltaic cell', 'Daniel cell', 'Lead accumulator', 'Dry cell'],
      answer: 2,
      explanation: 'A lead accumulator (car battery) is a rechargeable secondary cell. Voltaic, Daniel, and Dry cells are primary cells.'
    },
    {
      num: 25, topic: 'Chemical Effect',
      q: 'Electrolyte used in a secondary cell (lead accumulator) is',
      options: ['Acetic acid', 'Dilute sulphuric acid', 'Hydrochloric acid', 'Nitric acid'],
      answer: 1,
      explanation: 'A lead-acid secondary cell uses dilute sulphuric acid as its electrolyte.'
    },
    {
      num: 26, topic: 'Safety & Effects',
      q: 'Electric fuse',
      options: ['melts on passage of excess current', 'is better than MCB', 'melts only at high voltage', 'is dangerous to use'],
      answer: 0,
      explanation: 'A fuse wire has a low melting point so it melts and breaks the circuit whenever excess current flows.'
    },
    {
      num: 27, topic: 'Effects • NSO',
      q: 'Electrical energy is grouped by main output:\n1) Television, Radio, X (Sound)\n2) Electric bulb, Torch light, Y (Light)\n3) Toaster, Rice cooker, Z (Heat)\nSelect the correct option for X, Y, and Z:',
      options: [
        'X: Refrigerator | Y: Clock | Z: Microwave',
        'X: Music system | Y: Washing machine | Z: Heater',
        'X: Walkman | Y: Table lamp | Z: Electric kettle',
        'X: Air-conditioner | Y: Heater | Z: Hair drier'
      ],
      answer: 2,
      explanation: 'Walkman produces sound (X), Table lamp produces light (Y), and Electric kettle produces heat (Z)!'
    },
    {
      num: 28, topic: 'Magnetic Effect • NSO',
      q: 'The magnetic field strength of an electromagnet',
      options: [
        'Can be varied',
        'Is constant',
        'Can be varied only if the number of turns in the coil is increased',
        'None of these'
      ],
      answer: 0,
      explanation: 'An electromagnet’s strength can be varied by changing the current, the number of coil turns, or the core material!'
    },
    {
      num: 29, topic: 'Safety • NSTSE',
      q: 'Which type of fuse is generally used in electrical appliances for domestic use?',
      options: ['Kitkat', 'Ordinary', 'Cartridge', 'Miniature Circuit Breaker'],
      answer: 2,
      explanation: 'Cartridge fuses (small glass/ceramic tube fuses) are commonly used inside domestic electrical appliances and plugs.'
    },
    {
      num: 30, topic: 'Effects • NSTSE',
      q: 'Which of the following change electrical energy to heat, sound, and light energy respectively?',
      options: [
        'Electric kettle | Lamp | Radio',
        'Toaster | Electric fan | Rice cooker',
        'Hair dryer | Electric iron | Electric fan',
        'Electric iron | Television | Tube light'
      ],
      answer: 3,
      explanation: 'Electric iron → Heat, Television → Sound (and picture), Tube light → Light!'
    }
  ],

  // ALL 37 LEVEL II TEXTBOOK QUESTIONS (Pages 74–79)
  level2: [
    {
      num: 1, topic: 'Numerical • Formula I = Q/t',
      q: 'A current of 3 A flows through a wire for 10 seconds. What is the total charge that passes through the wire?',
      options: ['0.3 C', '30 C', '3 C', '300 C'],
      answer: 1,
      explanation: 'Using Q = I × t = 3 A × 10 s = 30 Coulombs (30 C)!'
    },
    {
      num: 2, topic: 'Electric Current',
      q: 'The SI unit of electric current is',
      options: ['Volt', 'Ampere', 'Ohm', 'Coulomb'],
      answer: 1,
      explanation: 'Ampere (A) is the SI unit of electric current.'
    },
    {
      num: 3, topic: 'Chemical Effect',
      q: 'Which one is used as the electrolyte in a Lead accumulator?',
      options: ['Dilute Hydrochloric acid', 'Concentrated Sulphuric acid', 'Concentrated Hydrochloric acid', 'Dilute Sulphuric acid'],
      answer: 3,
      explanation: 'Lead-acid accumulators use dilute sulphuric acid as the electrolyte between lead and lead dioxide plates.'
    },
    {
      num: 4, topic: 'Electric Current',
      q: 'If the current in a wire is doubled, the charge flowing per second becomes',
      options: ['Half', 'Same', 'Double', 'Zero'],
      answer: 2,
      explanation: 'Since I = Q / t, current IS the charge flowing per second. Double the current = double the charge per second!'
    },
    {
      num: 5, topic: 'Electric Current',
      q: 'The flow of electric charge through a conductor is called',
      options: ['Voltage', 'Electric current', 'Resistance', 'Power'],
      answer: 1,
      explanation: 'The flow of electric charge through a conductor is the definition of electric current.'
    },
    {
      num: 6, topic: 'Electric Current',
      q: 'Which of the following carries electric current in a metal wire?',
      options: ['Protons', 'Neutrons', 'Free electrons', 'Ions'],
      answer: 2,
      explanation: 'In metals, negatively charged free electrons move through the wire to carry electric current.'
    },
    {
      num: 7, topic: 'Electric Current',
      q: 'The amount of charge flowing through a conductor per second is called',
      options: ['Voltage', 'Resistance', 'Current', 'Energy'],
      answer: 2,
      explanation: 'Current = Charge / Time = amount of charge flowing per second.'
    },
    {
      num: 8, topic: 'Electric Current',
      q: 'Current flowing through a wire depends on',
      options: ['Length of wire', 'Thickness of wire', 'Material of wire', 'All of the above'],
      answer: 3,
      explanation: 'A wire’s resistance (and therefore current and heat produced) depends on its length, thickness, and material!'
    },
    {
      num: 9, topic: 'Electric Circuit',
      q: 'If no current flows in a circuit, the circuit is said to be',
      options: ['Closed', 'Complete', 'Open', 'Short'],
      answer: 2,
      explanation: 'An open circuit has a gap or open switch, so no current can flow.'
    },
    {
      num: 10, topic: 'Electric Circuit',
      q: 'Electric current flows only when',
      options: ['There is a battery', 'Circuit is open', 'Circuit is closed', 'Switch is broken'],
      answer: 2,
      explanation: 'A complete, closed circuit is required for current to flow continuously.'
    },
    {
      num: 11, topic: 'Heating Effect',
      q: 'The filament of a bulb becomes white hot but the connecting wires do not because',
      options: ['Filament is thicker', 'Filament has higher resistance', 'Filament is shorter', 'Filament is made of copper'],
      answer: 1,
      explanation: 'The thin tungsten filament has much higher resistance than thick copper connecting wires, so it heats up white-hot!'
    },
    {
      num: 12, topic: 'Safety Fuse',
      q: 'Which statement correctly explains the function of a fuse in a circuit?',
      options: ['It increases current', 'It completes the circuit', 'It melts and breaks the circuit if current is too high', 'It stores electric charge'],
      answer: 2,
      explanation: 'A fuse protects appliances by melting and opening the circuit when excessive current flows.'
    },
    {
      num: 13, topic: 'Cells & Batteries',
      q: 'A dry cell stops working after some time because',
      options: ['Zinc container breaks', 'Chemicals inside are used up', 'Carbon rod dissolves', 'Electrolyte evaporates'],
      answer: 1,
      explanation: 'A dry cell is a primary cell — once the chemical reactants inside are used up, it becomes "dead" and cannot be recharged.'
    },
    {
      num: 14, topic: 'Electric Circuit',
      q: 'Which of the following is essential for the flow of current in a circuit?',
      options: ['Open switch', 'Closed path', 'Broken wire', 'Insulator'],
      answer: 1,
      explanation: 'Current needs a continuous closed path made of conductors.'
    },
    {
      num: 15, topic: 'Circuit Diagram',
      q: 'Look at the circuit diagram below. What can be concluded from the figure?',
      diagramSvg: `
        <svg viewBox="0 0 280 120" style="width:100%;max-width:280px;">
          <rect x="40" y="18" width="200" height="84" fill="none" stroke="#1e293b" stroke-width="3"/>
          <!-- Battery on left -->
          <rect x="28" y="42" width="24" height="36" fill="#f8faff"/>
          <line x1="28" y1="50" x2="52" y2="50" stroke="#4f46e5" stroke-width="3"/>
          <line x1="34" y1="58" x2="46" y2="58" stroke="#ef4444" stroke-width="5"/>
          <line x1="28" y1="68" x2="52" y2="68" stroke="#4f46e5" stroke-width="3"/>
          <line x1="34" y1="76" x2="46" y2="76" stroke="#ef4444" stroke-width="5"/>
          <text x="14" y="65" font-size="10" font-weight="700" fill="#475569">Cell</text>
          <!-- Bulb on bottom -->
          <circle cx="140" cy="102" r="14" fill="#fff" stroke="#1e293b" stroke-width="2.5"/>
          <line x1="131" y1="93" x2="149" y2="111" stroke="#1e293b" stroke-width="2"/>
          <line x1="149" y1="93" x2="131" y2="111" stroke="#1e293b" stroke-width="2"/>
          <!-- Open switch on right -->
          <rect x="232" y="42" width="16" height="36" fill="#f8faff"/>
          <circle cx="240" cy="44" r="3.5" fill="#fff" stroke="#ef4444" stroke-width="2"/>
          <circle cx="240" cy="76" r="3.5" fill="#fff" stroke="#ef4444" stroke-width="2"/>
          <line x1="240" y1="44" x2="260" y2="68" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
          <text x="248" y="34" font-size="10" font-weight="800" fill="#ef4444">Switch</text>
        </svg>
      `,
      options: ['Circuit is complete', 'Circuit is open', 'Current flows', 'Fuse melts'],
      answer: 1,
      explanation: 'The switch on the right is lifted open, so the circuit is open and the bulb will not glow.'
    },
    {
      num: 16, topic: 'Circuit Symbols',
      q: 'Which symbol represents a CLOSED switch?',
      diagramSvg: `
        <svg viewBox="0 0 380 85" style="width:100%;max-width:380px;">
          <g transform="translate(8,8)"><rect width="80" height="68" rx="8" fill="#fff" stroke="#cbd5e1"/><text x="40" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#4f46e5">A</text><line x1="12" y1="45" x2="28" y2="45" stroke="#1e293b" stroke-width="2.5"/><circle cx="30" cy="45" r="3" fill="#fff" stroke="#1e293b" stroke-width="2"/><line x1="32" y1="43" x2="50" y2="30" stroke="#1e293b" stroke-width="2.5"/><circle cx="52" cy="45" r="3" fill="#fff" stroke="#1e293b" stroke-width="2"/><line x1="55" y1="45" x2="68" y2="45" stroke="#1e293b" stroke-width="2.5"/></g>
          <g transform="translate(102,8)"><rect width="80" height="68" rx="8" fill="#fff" stroke="#cbd5e1"/><text x="40" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#4f46e5">B</text><line x1="10" y1="43" x2="26" y2="43" stroke="#1e293b" stroke-width="2.5"/><circle cx="40" cy="43" r="14" fill="#fff" stroke="#1e293b" stroke-width="2.5"/><line x1="30" y1="33" x2="50" y2="53" stroke="#1e293b" stroke-width="2"/><line x1="50" y1="33" x2="30" y2="53" stroke="#1e293b" stroke-width="2"/><line x1="54" y1="43" x2="70" y2="43" stroke="#1e293b" stroke-width="2.5"/></g>
          <g transform="translate(196,8)"><rect width="80" height="68" rx="8" fill="#fff" stroke="#cbd5e1"/><text x="40" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#4f46e5">C</text><line x1="10" y1="43" x2="26" y2="43" stroke="#1e293b" stroke-width="2.5"/><circle cx="40" cy="43" r="14" fill="#fff" stroke="#1e293b" stroke-width="2.5"/><text x="40" y="48" text-anchor="middle" font-size="14" font-weight="800">A</text><line x1="54" y1="43" x2="70" y2="43" stroke="#1e293b" stroke-width="2.5"/></g>
          <g transform="translate(290,8)"><rect width="80" height="68" rx="8" fill="#fff" stroke="#cbd5e1"/><text x="40" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#4f46e5">D</text><line x1="12" y1="45" x2="28" y2="45" stroke="#1e293b" stroke-width="2.5"/><circle cx="30" cy="45" r="3" fill="#10b981" stroke="#065f46" stroke-width="2"/><line x1="33" y1="45" x2="49" y2="45" stroke="#10b981" stroke-width="3"/><circle cx="52" cy="45" r="3" fill="#10b981" stroke="#065f46" stroke-width="2"/><line x1="55" y1="45" x2="68" y2="45" stroke="#1e293b" stroke-width="2.5"/></g>
        </svg>
      `,
      options: ['Symbol A', 'Symbol B', 'Symbol C', 'Symbol D'],
      answer: 3,
      explanation: 'Symbol D shows the switch bar closed across both terminals, completing the circuit!'
    },
    {
      num: 17, topic: 'Electric Circuit',
      q: 'An electric bulb glows only when',
      options: ['Switch is open', 'Circuit is complete', 'Circuit has no battery', 'Fuse is broken'],
      answer: 1,
      explanation: 'Current only flows to light the bulb when the circuit is complete (closed).'
    },
    {
      num: 18, topic: 'Electric Circuit',
      q: 'Which device is used to control the flow of current in a circuit?',
      options: ['Battery', 'Switch', 'Bulb', 'Wire'],
      answer: 1,
      explanation: 'A switch turns current ON (closed) or OFF (open) whenever we want.'
    },
    {
      num: 19, topic: 'Electric Circuit',
      q: 'Which component provides energy to an electric circuit?',
      options: ['Switch', 'Fuse', 'Cell', 'Bulb'],
      answer: 2,
      explanation: 'The cell (or battery) converts chemical energy into electrical energy to push current around the circuit.'
    },
    {
      num: 20, topic: 'Multi-Statement Challenge',
      q: 'Which of the following statements are TRUE?\n(i) For electric current to flow, the circuit should be closed.\n(ii) A dry cell changes chemical energy into electrical energy.\n(iii) Conventionally, current flows from + terminal to − terminal.\n(iv) Distilled (pure) water is a poor conductor of electricity.',
      options: ['(i) and (ii) only', '(iii) and (iv) only', '(i), (ii) and (iii) only', '(i), (ii), (iii) and (iv)'],
      answer: 3,
      explanation: 'All four statements (i), (ii), (iii), and (iv) are completely true!'
    },
    {
      num: 21, topic: 'Circuit Puzzle',
      q: 'Five bulbs are connected to two dry cells. Bulb 1 is on the main wire. Bulb 2 is on parallel branch 1. Bulb 3 feeds parallel branches 4 & 5. When ONE bulb becomes faulty, the other FOUR remain lighted! Which bulb could be faulty?',
      diagramSvg: `
        <svg viewBox="0 0 340 130" style="width:100%;max-width:340px;">
          <line x1="30" y1="25" x2="310" y2="25" stroke="#1e293b" stroke-width="2.5"/>
          <line x1="30" y1="105" x2="310" y2="105" stroke="#1e293b" stroke-width="2.5"/>
          <line x1="30" y1="25" x2="30" y2="105" stroke="#1e293b" stroke-width="2.5"/>
          <!-- Parallel branches -->
          <line x1="145" y1="25" x2="145" y2="105" stroke="#1e293b" stroke-width="2.5"/>
          <line x1="240" y1="25" x2="240" y2="105" stroke="#1e293b" stroke-width="2.5"/>
          <line x1="310" y1="25" x2="310" y2="105" stroke="#1e293b" stroke-width="2.5"/>
          <!-- Battery top-left -->
          <rect x="65" y="13" width="38" height="24" fill="#eef2ff" stroke="#4f46e5" stroke-width="2" rx="4"/>
          <text x="84" y="29" text-anchor="middle" font-size="10" font-weight="800" fill="#4f46e5">2 Cells</text>
          <!-- Bulbs -->
          <g><circle cx="85" cy="105" r="13" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/><text x="85" y="109" text-anchor="middle" font-size="11" font-weight="800">1</text></g>
          <g><circle cx="145" cy="65" r="13" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/><text x="145" y="69" text-anchor="middle" font-size="11" font-weight="800">2</text></g>
          <g><circle cx="192" cy="105" r="13" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/><text x="192" y="109" text-anchor="middle" font-size="11" font-weight="800">3</text></g>
          <g><circle cx="240" cy="65" r="13" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/><text x="240" y="69" text-anchor="middle" font-size="11" font-weight="800">4</text></g>
          <g><circle cx="310" cy="65" r="13" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/><text x="310" y="69" text-anchor="middle" font-size="11" font-weight="800">5</text></g>
        </svg>
      `,
      options: ['1 only', '3 only', '2 or 4 only', '2 or 4 or 5 only'],
      answer: 3,
      explanation: 'If Bulb 1 fails, ALL go out. If Bulb 3 fails, Bulbs 4 & 5 go out. Only Bulbs 2, 4, or 5 sit on independent parallel branches!'
    },
    {
      num: 22, topic: 'Circuit Puzzle • NSO',
      q: 'Five lamps (L1–L5) and three materials (M1, M2, M3) are in a circuit: Top branch has M2 + L5 + L1; Middle branch has L2 + Battery; Bottom loop uses M1 and M3 with L3 & L4. If ONLY L2, L3, and L4 light up, what can we conclude?',
      options: [
        'Only M2 and M3 are insulators',
        'Only M1 and M3 are insulators',
        'Only M1 and M2 are conductors',
        'Only M1 and M3 are conductors'
      ],
      answer: 3,
      explanation: 'Because L3 and L4 light up, current flows through M1 and M3 (so M1 & M3 are conductors). Because L1 and L5 do NOT light up, M2 must be an insulator!'
    },
    {
      num: 23, topic: 'Heating Effect',
      q: 'Wires made from materials that melt quickly are used for making',
      options: ['Electric circuits', 'Electric bulbs', 'Electric fuses', 'Electric switches'],
      answer: 2,
      explanation: 'Fuse wires must melt quickly when current exceeds a safe limit so they break the circuit and prevent fires.'
    },
    {
      num: 24, topic: 'Heating Effect',
      q: 'Tungsten is used as the filament of an electric bulb because it',
      options: ['Has low resistance', 'Has high melting point', 'Is cheap', 'Is a poor conductor'],
      answer: 1,
      explanation: 'Tungsten’s very high melting point lets it reach 2500°C and glow brightly without melting.'
    },
    {
      num: 25, topic: 'Magnetic Effect',
      q: 'The magnetic field around a current-carrying coil exists',
      options: ['For three hours', 'As long as current flows', 'Permanently', 'For a short time only'],
      answer: 1,
      explanation: 'An electromagnet stays magnetized only as long as electric current flows through its coil.'
    },
    {
      num: 26, topic: 'Magnetic Effect',
      q: 'The strength of an electromagnet can be increased by',
      options: ['Increasing turns of coil', 'Increasing current', 'Using soft iron core', 'All of the above'],
      answer: 3,
      explanation: 'More coil turns, higher electric current, and a soft iron core all make an electromagnet stronger!'
    },
    {
      num: 27, topic: 'Magnetic Effect',
      q: 'Which device works on the magnetic effect of electric current?',
      options: ['Electric bell', 'Electric heater', 'Electric fuse', 'Electric bulb'],
      answer: 0,
      explanation: 'An electric bell uses an electromagnet (magnetic effect). Heater, fuse, and bulb use the heating effect.'
    },
    {
      num: 28, topic: 'Effects Matching',
      q: 'Which correctly matches the device and its working principle?',
      options: [
        'Electric bell – Chemical effect',
        'Electric heater – Magnetic effect',
        'Electric motor – Heating effect',
        'Lead-acid battery – Chemical effect'
      ],
      answer: 3,
      explanation: 'A lead-acid battery works on the chemical effect of electric current! (Bell & motor = magnetic; heater = heating.)'
    },
    {
      num: 29, topic: 'Chemical Effect',
      q: 'The cathode is the',
      options: ['Positively charged electrode', 'Negatively charged electrode', 'Positive ion in electrolyte', 'Negative ion in electrolyte'],
      answer: 1,
      explanation: 'In electrolysis/chemical effect, the cathode is the negatively charged electrode (anode is positive).'
    },
    {
      num: 30, topic: 'Chemical Effect',
      q: 'The chemical effect of electric current is used in',
      options: ['Electric bulb', 'Electric motor', 'Electroplating', 'Fuse'],
      answer: 2,
      explanation: 'Electroplating coats one metal onto another using the chemical effect of electric current!'
    },
    {
      num: 31, topic: 'Magnetic Effect • NSO',
      q: 'A coil of wire is wrapped around an iron bar and connected to dry cells and a switch. When the switch is closed, the iron bar attracts iron filings. Which statement is INCORRECT?',
      options: [
        'The iron bar is demagnetised when electricity passes through it.',
        'The iron bar loses its magnetism when the switch is turned off.',
        'The experiment shows the magnetic effect of an electric current.',
        'The iron filings will not be attracted when the dry cells run out of energy.'
      ],
      answer: 0,
      explanation: 'Statement A is INCORRECT — the iron bar becomes MAGNETISED (not demagnetised!) when electricity passes through the coil!'
    },
    {
      num: 32, topic: 'Assertion & Reason',
      q: 'Assertion (A): A fuse melts when excessive current flows through it.\nReason (R): Fuse wire has a very high melting point.',
      options: [
        'Both A and R are true & R explains A',
        'Both A and R are true but R does not explain A',
        'A is true but R is false',
        'A is false but R is true'
      ],
      answer: 2,
      explanation: 'A is TRUE, but R is FALSE! A fuse wire actually has a very LOW melting point so it melts easily on excess current.'
    },
    {
      num: 33, topic: 'Assertion & Reason',
      q: 'Assertion (A): Tungsten is used as the filament in an electric bulb.\nReason (R): Tungsten has a very high melting point.',
      options: [
        'Both A and R are true & R explains A',
        'Both A and R are true but R does not explain A',
        'A is true but R is false',
        'A is false but R is true'
      ],
      answer: 0,
      explanation: 'Both A and R are true, and tungsten’s very high melting point is the exact reason it is used as a bulb filament!'
    },
    {
      num: 34, topic: 'Assertion & Reason',
      q: 'Assertion (A): A dry cell is called a primary cell.\nReason (R): The chemical reactions inside a dry cell cannot be reversed.',
      options: [
        'Both A and R are true & R explains A',
        'Both A and R are true but R does not explain A',
        'A is true but R is false',
        'A is false but R is true'
      ],
      answer: 0,
      explanation: 'Both A and R are true! Because its chemical reaction cannot be reversed, a dry cell cannot be recharged — making it a primary cell.'
    },
    {
      num: 35, topic: 'Case Study • Electric Bell',
      caseStudy:
        'An electric bell works using the magnetic effect of electric current. When the switch is pressed, current flows through the coil, and it becomes an electromagnet. This electromagnet pulls the iron armature towards it. The hammer attached to the armature hits the gong and produces sound. When the armature moves, the circuit breaks and the current stops. The coil loses its magnetism, and the armature returns to its original position. This make-and-break process happens very fast, causing the bell to ring continuously.',
      q: 'What makes the coil act like a magnet in an electric bell?',
      options: ['Presence of iron core alone', 'Flow of electric current', 'Hammer hitting the gong', 'Open circuit'],
      answer: 1,
      explanation: 'The flow of electric current through the coil creates the magnetic field that turns it into an electromagnet!'
    },
    {
      num: 36, topic: 'Case Study • Electric Bell',
      caseStudy:
        'An electric bell works using the magnetic effect of electric current. When the switch is pressed, current flows through the coil, and it becomes an electromagnet. This electromagnet pulls the iron armature towards it. The hammer attached to the armature hits the gong and produces sound. When the armature moves, the circuit breaks and the current stops.',
      q: 'The hammer hits the gong because:',
      options: ['The coil becomes hot', 'The armature melts', 'The coil becomes an electromagnet', 'The battery is weak'],
      answer: 2,
      explanation: 'When current flows, the coil becomes an electromagnet and pulls the iron armature (with hammer attached) into the gong!'
    },
    {
      num: 37, topic: 'Case Study • Electric Bell',
      caseStudy:
        'When the armature moves towards the electromagnet, the hammer hits the gong. At that moment, the contact opens, the circuit breaks and the current stops. The coil loses its magnetism, and the armature returns to its original position.',
      q: 'What happens when the armature is pulled towards the electromagnet?',
      options: ['The circuit breaks', 'The gong breaks', 'The hammer stops moving forever', 'The current increases'],
      answer: 0,
      explanation: 'As the armature moves away from the contact screw, the circuit breaks, stopping the current so the armature can spring back!'
    }
  ]
};
