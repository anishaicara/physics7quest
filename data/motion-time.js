// Chapter 02: Motion and Time — Foundation Class VII Physics
// Built directly from the uploaded textbook pages (Pages 27–60)

window.MOTION_TIME_DATA = {
  id: 'motion-time',
  title: 'Motion & Time',
  subtitle: 'Types of Motion, Distance vs Displacement, Speed, Velocity, Acceleration & Graphs',
  icon: '🚀',
  accent: '#0ea5e9',
  soft: '#e0f2fe',
  badge: 'Full Textbook Edition • 75 MCQs',
  featured: true,
  description:
    'Master rest & motion, 7 types of motion, distance vs displacement, speed vs velocity, acceleration & gravity (g = 9.8 m/s²), motion graphs, and all 75 textbook MCQs!',

  stories: [
    {
      id: 'mt-story-1',
      title: '1. Rest, Motion & 7 Types of Motion',
      badge: 'Pages 27–32 • Motion Around Us',
      customSvg: `
        <svg viewBox="0 0 420 205" style="width:100%;max-height:245px;background:#fff;border-radius:12px;">
          <rect x="14" y="14" width="392" height="177" rx="12" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2"/>
          <text x="210" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">Rest & Motion are Relative!</text>
          <g font-size="10.5" font-weight="700">
            <rect x="24" y="48" width="118" height="58" rx="8" fill="#fff" stroke="#7dd3fc"/>
            <text x="83" y="68" text-anchor="middle" fill="#0284c7">🚗 Translatory</text>
            <text x="83" y="88" text-anchor="middle" font-size="9.5" fill="#475569">Car on road, falling stone</text>

            <rect x="151" y="48" width="118" height="58" rx="8" fill="#fff" stroke="#7dd3fc"/>
            <text x="210" y="68" text-anchor="middle" fill="#7c3aed">🎡 Rotatory</text>
            <text x="210" y="88" text-anchor="middle" font-size="9.5" fill="#475569">Spinning top, fan, Earth</text>

            <rect x="278" y="48" width="118" height="58" rx="8" fill="#fff" stroke="#7dd3fc"/>
            <text x="337" y="68" text-anchor="middle" fill="#ea580c">🕰️ Oscillatory</text>
            <text x="337" y="88" text-anchor="middle" font-size="9.5" fill="#475569">Pendulum, swing, guitar</text>

            <rect x="24" y="118" width="180" height="58" rx="8" fill="#fff" stroke="#7dd3fc"/>
            <text x="114" y="138" text-anchor="middle" fill="#059669">🪐 Circular & Periodic</text>
            <text x="114" y="158" text-anchor="middle" font-size="9.5" fill="#475569">Earth around Sun, clock pendulum</text>

            <rect x="216" y="118" width="180" height="58" rx="8" fill="#fff" stroke="#7dd3fc"/>
            <text x="306" y="138" text-anchor="middle" fill="#db2777">🦋 Curvilinear & Random</text>
            <text x="306" y="158" text-anchor="middle" font-size="9.5" fill="#475569">Roller coaster • Flying butterfly</text>
          </g>
        </svg>
      `,
      caption: 'A passenger inside a moving train is at REST relative to the train, yet IN MOTION relative to the station!',
      lead: 'There is no absolute rest or motion — an object is at rest or in motion only compared to its surroundings!',
      points: [
        '<strong>Translatory & Curvilinear:</strong> Moving along a straight line (car on straight road) or curved path (ball thrown in air, roller coaster).',
        '<strong>Rotatory Motion:</strong> Spinning about a fixed axis (spinning top, ceiling fan, Ferris wheel, Earth rotating on its axis).',
        '<strong>Oscillatory & Periodic:</strong> Moving to-and-fro about a mean position (pendulum, swing, guitar string). Periodic motion repeats at regular time intervals!',
        '<strong>Random Motion:</strong> Unpredictable zigzag path (butterfly in a garden, gas molecules, houseflies).'
      ],
      funFact: 'Quartz clocks measure time with the highest everyday accuracy; blinking of eyes is irregular and cannot be used to measure time!',
      quickCheck: {
        question: 'Quick Check: The motion of a playground swing is an example of which type of motion?',
        options: ['Random motion', 'Translatory motion', 'Oscillatory motion', 'Straight-line motion'],
        correct: 2,
        explanation: 'A swing moves to-and-fro about its central mean position — classic oscillatory motion!'
      }
    },
    {
      id: 'mt-story-2',
      title: '2. Distance vs Displacement & Odometer',
      badge: 'Pages 32–34 • Scalar vs Vector Path',
      customSvg: `
        <svg viewBox="0 0 420 205" style="width:100%;max-height:245px;background:#fff;border-radius:12px;">
          <rect x="14" y="14" width="392" height="177" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
          <text x="210" y="36" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">Distance (Actual Path) vs Displacement (Shortest Line)</text>
          <circle cx="62" cy="118" r="10" fill="#4f46e5"/><text x="62" y="142" text-anchor="middle" font-size="11" font-weight="800" fill="#4f46e5">Start A</text>
          <circle cx="358" cy="118" r="10" fill="#10b981"/><text x="358" y="142" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">End B</text>
          <path d="M72 114 Q140 42 210 74 T348 114" fill="none" stroke="#f59e0b" stroke-width="4" stroke-dasharray="7 4"/>
          <text x="210" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">Distance (Scalar • Always Positive)</text>
          <line x1="74" y1="118" x2="342" y2="118" stroke="#0284c7" stroke-width="4.5"/>
          <polygon points="342,111 354,118 342,125" fill="#0284c7"/>
          <text x="210" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">Displacement (Vector • Shortest Straight Line)</text>
          <text x="210" y="174" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Rule: Displacement ≤ Distance  •  Full circle round → Displacement = 0!</text>
        </svg>
      `,
      caption: 'Distance depends on the whole route taken; Displacement only cares about Start → End in a straight line!',
      lead: 'Walk all the way around a circular track and return to start: your distance is 2πr, yet your displacement is ZERO!',
      points: [
        '<strong>Distance (Scalar):</strong> Total length of actual path travelled. Always positive; measured in <strong>m</strong> (SI) or <strong>cm</strong> (CGS).',
        '<strong>Displacement (Vector):</strong> Shortest straight-line distance from start to finish in a specific direction. Can be <strong>positive, negative, or ZERO</strong>!',
        '<strong>Golden Inequality:</strong> For any moving object, <strong>Displacement ≤ Distance</strong> (they are equal ONLY when moving in a straight line without turning back!).',
        '<strong>Odometer:</strong> Device in cars/bikes that measures total <strong>distance</strong> travelled directly in <strong>km</strong>.'
      ],
      funFact: 'After HALF a circle of radius r, Distance = πr, while Displacement = the straight diameter = 2r!',
      quickCheck: {
        question: 'Quick Check: A ball is thrown 50 m straight up and falls back into your hand. What are its distance and displacement?',
        options: ['100 m and 100 m', '50 m and 0 m', '100 m and 0 m', '0 m and 100 m'],
        correct: 2,
        explanation: 'Total path = 50 m up + 50 m down = 100 m. Because it returned to the exact starting point, Displacement = 0 m!'
      }
    },
    {
      id: 'mt-story-3',
      title: '3. Speed, Velocity & Speedometer',
      badge: 'Pages 34–39 • How Fast & Which Way?',
      customSvg: `
        <svg viewBox="0 0 420 205" style="width:100%;max-height:245px;background:#fff;border-radius:12px;">
          <g transform="translate(12,14)">
            <rect width="192" height="177" rx="12" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2"/>
            <text x="96" y="26" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">Speed (Scalar)</text>
            <text x="96" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#0284c7">Speed = Distance / Time</text>
            <text x="16" y="84" font-size="10.5" font-weight="700" fill="#334155">• Magnitude only</text>
            <text x="16" y="104" font-size="10.5" font-weight="700" fill="#334155">• Always positive</text>
            <text x="16" y="124" font-size="10.5" font-weight="700" fill="#334155">• SI Unit: m/s</text>
            <text x="16" y="146" font-size="10" font-weight="800" fill="#0369a1">Speedometer shows</text>
            <text x="16" y="162" font-size="10" font-weight="800" fill="#0369a1">instant speed in km/h!</text>
          </g>
          <g transform="translate(216,14)">
            <rect width="192" height="177" rx="12" fill="#eef2ff" stroke="#a5b4fc" stroke-width="2"/>
            <text x="96" y="26" text-anchor="middle" font-size="12.5" font-weight="800" fill="#3730a3">Velocity (Vector)</text>
            <text x="96" y="54" text-anchor="middle" font-size="12.5" font-weight="800" fill="#4f46e5">Velocity = Displacement / Time</text>
            <text x="16" y="84" font-size="10.5" font-weight="700" fill="#334155">• Magnitude + Direction</text>
            <text x="16" y="104" font-size="10.5" font-weight="700" fill="#334155">• Can be +, −, or 0</text>
            <text x="16" y="124" font-size="10.5" font-weight="700" fill="#334155">• 1 km/h = 5/18 m/s</text>
            <text x="16" y="146" font-size="10" font-weight="800" fill="#4f46e5">Circle at constant speed =</text>
            <text x="16" y="162" font-size="10" font-weight="800" fill="#4f46e5">NON-uniform velocity!</text>
          </g>
        </svg>
      `,
      caption: 'Speed tells you how fast; Velocity tells you how fast AND in which direction!',
      lead: 'A car driving in a circle at a steady 40 km/h has UNIFORM speed — yet NON-UNIFORM velocity because its direction keeps changing!',
      points: [
        '<strong>Uniform vs Non-Uniform Motion:</strong> Equal distances in equal time intervals = <strong>Uniform</strong> (constant speed). Unequal distances in equal times (like a falling ball) = <strong>Non-uniform</strong>.',
        '<strong>Average Speed:</strong> <strong>Total Distance ÷ Total Time</strong>.',
        '<strong>Speedometer vs Odometer:</strong> Speedometer shows <strong>instantaneous speed</strong> (km/h); Odometer records <strong>total distance</strong> (km).'
      ],
      funFact: 'Remember: 90 km/h = 90 × (5/18) = 25 m/s, and 54 km/h = 15 m/s!',
      quickCheck: {
        question: 'Quick Check: A car moves on a circular track at a steady 30 km/h. Which statement is true?',
        options: ['Uniform speed & uniform velocity', 'Uniform speed & non-uniform velocity', 'Zero speed', 'Zero distance'],
        correct: 1,
        explanation: 'Its speed stays 30 km/h (uniform), but its direction constantly changes around the circle, making velocity non-uniform!'
      }
    },
    {
      id: 'mt-story-4',
      title: '4. Acceleration, Retardation & Gravity (g)',
      badge: 'Pages 39–42 • Changing Velocity',
      customSvg: `
        <svg viewBox="0 0 420 205" style="width:100%;max-height:245px;background:#fff;border-radius:12px;">
          <rect x="14" y="14" width="392" height="177" rx="12" fill="#fffbeb" stroke="#fde68a" stroke-width="2"/>
          <text x="210" y="38" text-anchor="middle" font-size="14" font-weight="800" fill="#92400e">a = (v − u) / t   •   v = u + at</text>
          <g font-size="10.5" font-weight="700">
            <rect x="26" y="54" width="116" height="118" rx="10" fill="#ecfdf5" stroke="#6ee7b7"/>
            <text x="84" y="76" text-anchor="middle" fill="#065f46">Positive (+a)</text>
            <text x="84" y="102" text-anchor="middle" font-size="10" fill="#047857">Velocity INCREASES</text>
            <text x="84" y="124" text-anchor="middle" font-size="9.5" fill="#334155">Car speeding up,</text>
            <text x="84" y="140" text-anchor="middle" font-size="9.5" fill="#334155">falling ball</text>

            <rect x="152" y="54" width="116" height="118" rx="10" fill="#fef2f2" stroke="#fecaca"/>
            <text x="210" y="76" text-anchor="middle" fill="#991b1b">Retardation (−a)</text>
            <text x="210" y="102" text-anchor="middle" font-size="10" fill="#dc2626">Velocity DECREASES</text>
            <text x="210" y="124" text-anchor="middle" font-size="9.5" fill="#334155">Applying brakes,</text>
            <text x="210" y="140" text-anchor="middle" font-size="9.5" fill="#334155">train stopping</text>

            <rect x="278" y="54" width="116" height="118" rx="10" fill="#eef2ff" stroke="#a5b4fc"/>
            <text x="336" y="76" text-anchor="middle" fill="#3730a3">Gravity (g)</text>
            <text x="336" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#4f46e5">9.8 m/s²</text>
            <text x="336" y="128" text-anchor="middle" font-size="9.5" fill="#334155">Pulls freely falling</text>
            <text x="336" y="144" text-anchor="middle" font-size="9.5" fill="#334155">objects downward!</text>
          </g>
        </svg>
      `,
      caption: 'Acceleration is the rate of change of velocity per unit time. Its SI unit is m/s²!',
      lead: 'Whenever you speed up, slow down, or turn a corner, your velocity changes — meaning you are accelerating!',
      points: [
        '<strong>Formula:</strong> <strong>a = (v − u) / t</strong> (and <strong>v = u + at</strong>), where u = initial velocity, v = final velocity, t = time.',
        '<strong>Units & Nature:</strong> SI unit is <strong>m/s²</strong> (CGS: cm/s²; also km/h²). Acceleration is a <strong>vector</strong> quantity.',
        '<strong>Positive vs Retardation:</strong> Speeding up = Positive acceleration; Slowing down = Negative acceleration (<strong>Retardation</strong>); Constant velocity = <strong>Zero acceleration</strong>!',
        '<strong>Acceleration due to Gravity (g):</strong> Freely falling bodies accelerate downward toward Earth’s centre at <strong>g = 9.8 m/s²</strong>.'
      ],
      funFact: 'If a bike at 20 m/s brakes at 5 m/s², stopping time t = (v − u)/a = (0 − 20)/(−5) = 4 seconds!',
      quickCheck: {
        question: 'Quick Check: A car speeds up from 10 m/s to 20 m/s in 5 seconds. What is its acceleration?',
        options: ['2 m/s²', '4 m/s²', '6 m/s²', '10 m/s²'],
        correct: 0,
        explanation: 'a = (v − u) / t = (20 − 10) / 5 = 10 / 5 = 2 m/s²!'
      }
    },
    {
      id: 'mt-story-5',
      title: '5. Reading Distance-Time & Displacement-Time Graphs',
      badge: 'Pages 42–47 • Slope = Speed / Velocity',
      customSvg: `
        <svg viewBox="0 0 420 205" style="width:100%;max-height:245px;background:#fff;border-radius:12px;">
          <g transform="translate(10,14)">
            <rect width="94" height="177" rx="10" fill="#fef3c7" stroke="#fde68a" stroke-width="2"/>
            <text x="47" y="24" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">At Rest</text>
            <line x1="16" y1="126" x2="78" y2="126" stroke="#334155" stroke-width="2"/>
            <line x1="16" y1="126" x2="16" y2="46" stroke="#334155" stroke-width="2"/>
            <line x1="16" y1="84" x2="76" y2="84" stroke="#d97706" stroke-width="3.5"/>
            <text x="47" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">Flat Line</text>
            <text x="47" y="166" text-anchor="middle" font-size="9" fill="#92400e">v = 0</text>
          </g>
          <g transform="translate(112,14)">
            <rect width="94" height="177" rx="10" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2"/>
            <text x="47" y="24" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Uniform</text>
            <line x1="16" y1="126" x2="78" y2="126" stroke="#334155" stroke-width="2"/>
            <line x1="16" y1="126" x2="16" y2="46" stroke="#334155" stroke-width="2"/>
            <line x1="16" y1="126" x2="74" y2="54" stroke="#0284c7" stroke-width="3.5"/>
            <text x="47" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Straight Slope</text>
            <text x="47" y="166" text-anchor="middle" font-size="9" fill="#075985">Constant speed</text>
          </g>
          <g transform="translate(214,14)">
            <rect width="94" height="177" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"/>
            <text x="47" y="24" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">Accelerating</text>
            <line x1="16" y1="126" x2="78" y2="126" stroke="#334155" stroke-width="2"/>
            <line x1="16" y1="126" x2="16" y2="46" stroke="#334155" stroke-width="2"/>
            <path d="M16 126 Q52 118 74 52" fill="none" stroke="#10b981" stroke-width="3.5"/>
            <text x="47" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">Curves Up</text>
            <text x="47" y="166" text-anchor="middle" font-size="9" fill="#047857">Speed rising</text>
          </g>
          <g transform="translate(316,14)">
            <rect width="94" height="177" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="2"/>
            <text x="47" y="24" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">Retarding</text>
            <line x1="16" y1="126" x2="78" y2="126" stroke="#334155" stroke-width="2"/>
            <line x1="16" y1="126" x2="16" y2="46" stroke="#334155" stroke-width="2"/>
            <path d="M16 126 Q28 66 76 58" fill="none" stroke="#ef4444" stroke-width="3.5"/>
            <text x="47" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">Flattens Out</text>
            <text x="47" y="166" text-anchor="middle" font-size="9" fill="#b91c1c">Speed falling</text>
          </g>
        </svg>
      `,
      caption: 'The slope of a Distance-Time (S-t) graph directly gives the Speed (and for Displacement-Time, Velocity)!',
      lead: 'A single glance at a Distance-Time graph tells you if an object is stopped, cruising, speeding up, or braking!',
      points: [
        '<strong>Slope = Speed:</strong> A <strong>steeper</strong> line means <strong>higher speed</strong>; a <strong>flat horizontal</strong> line means <strong>at rest (v = 0)</strong>.',
        '<strong>Curved S-t Graphs:</strong> Curving upward (steeper slope) = <strong>accelerating</strong>; flattening out (decreasing slope) = <strong>retarding</strong>.',
        '<strong>Crossing Lines:</strong> When two cyclists’ S-t graphs intersect at a point, they are at the <strong>same position at the same time (passing each other)</strong>!'
      ],
      funFact: 'You can use a Distance-Time graph to read position at any instant, distance in any interval, AND speed!',
      quickCheck: {
        question: 'Quick Check: What physical quantity do we get from the SLOPE of a Distance–Time (S–t) graph?',
        options: ['Time', 'Speed', 'Mass', 'Force'],
        correct: 1,
        explanation: 'Slope = Change in Distance ÷ Change in Time = Speed!'
      }
    },
    {
      id: 'mt-story-6',
      title: '6. Speed-Time & Velocity-Time Graphs',
      badge: 'Pages 47–49 • Area Under v-t Graph = Distance!',
      customSvg: `
        <svg viewBox="0 0 420 205" style="width:100%;max-height:245px;background:#fff;border-radius:12px;">
          <g transform="translate(14,14)">
            <rect width="124" height="177" rx="10" fill="#eef2ff" stroke="#c7d2fe" stroke-width="2"/>
            <text x="62" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">Constant Velocity</text>
            <line x1="22" y1="126" x2="106" y2="126" stroke="#334155" stroke-width="2"/>
            <line x1="22" y1="126" x2="22" y2="44" stroke="#334155" stroke-width="2"/>
            <line x1="22" y1="74" x2="102" y2="74" stroke="#4f46e5" stroke-width="3.5"/>
            <text x="62" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4338ca">Horizontal line</text>
            <text x="62" y="166" text-anchor="middle" font-size="9" fill="#4f46e5">a = 0</text>
          </g>
          <g transform="translate(148,14)">
            <rect width="124" height="177" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="2"/>
            <text x="62" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">Uniform Accel.</text>
            <line x1="22" y1="126" x2="106" y2="126" stroke="#334155" stroke-width="2"/>
            <line x1="22" y1="126" x2="22" y2="44" stroke="#334155" stroke-width="2"/>
            <polygon points="22,126 102,126 102,52" fill="#10b981" opacity="0.22"/>
            <line x1="22" y1="126" x2="102" y2="52" stroke="#10b981" stroke-width="3.5"/>
            <text x="62" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">Slopes Upward</text>
            <text x="62" y="166" text-anchor="middle" font-size="9" fill="#065f46">Area = ½ × b × h</text>
          </g>
          <g transform="translate(282,14)">
            <rect width="124" height="177" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="2"/>
            <text x="62" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#991b1b">Uniform Retard.</text>
            <line x1="22" y1="126" x2="106" y2="126" stroke="#334155" stroke-width="2"/>
            <line x1="22" y1="126" x2="22" y2="44" stroke="#334155" stroke-width="2"/>
            <line x1="22" y1="54" x2="102" y2="126" stroke="#ef4444" stroke-width="3.5"/>
            <text x="62" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">Slopes Downward</text>
            <text x="62" y="166" text-anchor="middle" font-size="9" fill="#991b1b">Slowing to stop</text>
          </g>
        </svg>
      `,
      caption: 'Don’t confuse S-t and v-t graphs! On a v-t graph, a horizontal line means CONSTANT VELOCITY (moving, not stopped)!',
      lead: 'Velocity-Time (v-t) graphs reveal BOTH acceleration (from the slope) AND displacement (from the area under the line)!',
      points: [
        '<strong>Horizontal v-t Line:</strong> Velocity stays constant (<strong>uniform velocity</strong>, acceleration = 0).',
        '<strong>Upward Straight v-t Line:</strong> Velocity increases at a constant rate (<strong>uniform acceleration</strong>).',
        '<strong>Downward Straight v-t Line:</strong> Velocity decreases at a constant rate (<strong>uniform retardation</strong>).',
        '<strong>Super Trick (Area = Displacement!):</strong> The area under a v-t graph equals Displacement! For a triangle from (0,0) to (2 s, 4 m/s): Area = ½ × 2 × 4 = <strong>4 m</strong>!'
      ],
      funFact: 'When a ball rolls down a smooth ramp onto a smooth flat floor, its v-t graph slopes UP on the ramp, then turns HORIZONTAL on the flat floor!',
      quickCheck: {
        question: 'Quick Check: On a Velocity–Time graph, what does a horizontal straight line parallel to the time axis show?',
        options: ['Body is at rest', 'Body moves with uniform (constant) velocity', 'Body is accelerating', 'Body is slowing down'],
        correct: 1,
        explanation: 'A horizontal v-t line means velocity does not change over time → uniform velocity!'
      }
    }
  ],

  // ALL 33 LEVEL I TEXTBOOK MCQs (Pages 50–54)
  level1: [
    { num: 1, topic: 'Rest & Motion', q: 'In five minutes, the distance between a pole and a car changes progressively. What is true about the car?', options: ['Car is at rest', 'Car is in motion', 'Nothing can be said with this information', 'None of the above'], answer: 1, explanation: 'Because its position relative to the stationary pole changes with time, the car is in motion!' },
    { num: 2, topic: 'Types of Motion', q: 'Spinning of a body about its axis is:', options: ['Rotatory', 'Circular', 'Translational', 'None of these'], answer: 0, explanation: 'Spinning about a fixed axis is rotatory (rotational) motion!' },
    { num: 3, topic: 'Types of Motion', q: 'Motion of riders in a Ferris wheel is:', options: ['Rotatory', 'Translational', 'Non relative', 'None of above'], answer: 0, explanation: 'A Ferris wheel rotates around its central fixed axis — rotatory motion!' },
    { num: 4, topic: 'Distance & Displacement', q: 'In case of a moving body:', options: ['Displacement > Distance', 'Displacement < Distance', 'Displacement ≥ Distance', 'Displacement ≤ Distance'], answer: 3, explanation: 'Displacement is the shortest straight path, so it is always less than or equal to distance!' },
    { num: 5, topic: 'Distance', q: 'Distance is always:', options: ['shortest length between two points in a particular direction', 'length of path covered by an object between two points', 'product of length and time', 'None of the above'], answer: 1, explanation: 'Distance is the total length of the actual path covered between two points.' },
    { num: 6, topic: 'Displacement', q: 'Which of the following is NOT a characteristic of displacement?', options: ['It is always positive', 'It has both magnitude and direction', 'It can be zero', 'Its magnitude is less than or equal to the actual path length'], answer: 0, explanation: 'Displacement can be positive, negative, OR zero — it is NOT always positive!' },
    { num: 7, topic: 'Distance', q: 'Distance:', options: ['is always positive', 'is always negative', 'may be positive as well as negative', 'is neither positive nor negative'], answer: 0, explanation: 'For any moving object, distance is always positive!' },
    { num: 8, topic: 'Displacement', q: 'A car travels 20 m east in 1.0 second. The displacement of the car at the end of this 1.0 second interval is:', options: ['20 m/s', '20 m', '20 m east', '20 m/s east'], answer: 2, explanation: 'Displacement is a vector (distance + direction) → 20 m east!' },
    { num: 9, topic: 'Distance & Displacement', q: 'A ball is thrown vertically upwards, rises 50 m, and comes back to the thrower:', options: ['The total distance covered by the ball is 100 m', 'The net displacement of the ball is zero', 'The displacement is 100 m', 'Both (A) & (B)'], answer: 3, explanation: 'Distance = 50 + 50 = 100 m, and since it returned to start, net displacement = 0!' },
    { num: 10, topic: 'Instruments', q: 'A device that is used to measure distance moved by a vehicle is known as:', options: ['Speedometer', 'Odometer', 'Chronometer', 'Ammeter'], answer: 1, explanation: 'An odometer measures total distance travelled in km.' },
    { num: 11, topic: 'Uniform Speed', q: 'A particle is travelling with a constant speed. This means:', options: ['Its position remains constant as time passes', 'It covers equal distances in equal intervals of time', 'Its acceleration is zero', 'It does not change its direction of motion'], answer: 1, explanation: 'Constant speed means equal distances are covered in equal intervals of time!' },
    { num: 12, topic: 'Speed Numerical', q: 'In 10 minutes, a car with a speed of 60 km/h travels a distance of:', options: ['6 km', '600 km', '10 km', '7 km'], answer: 2, explanation: '10 min = 1/6 hour. Distance = 60 × (1/6) = 10 km!' },
    { num: 13, topic: 'Velocity', q: 'An object moving with a speed of 5 m/s comes to rest in 10 s after the brakes are applied. What is its initial velocity?', options: ['Zero', '5 m/s', '15 m/s', '50 m/s'], answer: 1, explanation: 'It was moving at 5 m/s before braking, so initial velocity u = 5 m/s (and final velocity v = 0)!' },
    { num: 14, topic: 'Speed Conversion', q: 'Speed of 90 km/h when expressed in m/s is:', options: ['2.5', '25', '250', '90000'], answer: 1, explanation: '90 × (5/18) = 5 × 5 = 25 m/s!' },
    { num: 15, topic: 'Scalars', q: 'Distance is a _______ quantity:', options: ['Scalar', 'Vector', 'Both A and B', 'None of these'], answer: 0, explanation: 'Distance has magnitude only — it is a scalar quantity.' },
    { num: 16, topic: 'Acceleration Units', q: 'km/h² is a unit of:', options: ['Velocity', 'Speed', 'Acceleration', 'Distance'], answer: 2, explanation: 'Distance / Time² (like m/s² or km/h²) is a unit of acceleration!' },
    { num: 17, topic: 'Instruments', q: 'Weight may be measured by a:', options: ['Physical balance', 'Beam balance', 'Spring balance', 'Both A and B'], answer: 2, explanation: 'A spring balance measures gravitational force (weight), while beam/physical balances measure mass.' },
    { num: 18, topic: 'Gravity', q: 'Which principle is applied in a plumb line?', options: ['Principle of force of gravity', 'Principle of beam balance', 'Principle of physical balance', 'None of these'], answer: 0, explanation: 'Gravity pulls the plumb bob vertically downward toward Earth’s centre!' },
    { num: 19, topic: 'Uniform Velocity', q: 'A body is moving with uniform velocity of 10 m/s. The velocity of the body after 10 s is:', options: ['100 m/s', '50 m/s', '10 m/s', '5 m/s'], answer: 2, explanation: 'Uniform velocity means velocity never changes — so after 10 s it is still 10 m/s!' },
    { num: 20, topic: 'Speed Numerical', q: 'In 12 minutes, a car whose speed is 35 km/h travels a distance of:', options: ['7 km', '3.5 km', '14 km', '28 km'], answer: 0, explanation: '12 min = 12/60 = 1/5 hour. Distance = 35 × (1/5) = 7 km!' },
    { num: 21, topic: 'Instruments', q: 'The device used to measure the speed of a vehicle is:', options: ['Odometer', 'Speedometer', 'Thermometer', 'Voltmeter'], answer: 1, explanation: 'A speedometer shows instantaneous speed directly in km/h.' },
    { num: 22, topic: 'Distance Numerical', q: 'Light takes ~8.5 minutes (510 s) from the Sun to Earth at 3 × 10⁵ km/s. The distance from Sun to Earth is approx:', options: ['1.53 × 10⁸ km', '3 × 10⁸ km', '4 × 10⁸ km', '2.55 × 10⁶ km'], answer: 0, explanation: 'Distance = Speed × Time ≈ 3 × 10⁵ × 510 ≈ 1.53 × 10⁸ km (about 150 million km)!' },
    { num: 23, topic: 'Time Instruments', q: 'Which of the following instruments measures time with the most accuracy?', options: ['Sun dial', 'Sand clock', 'Quartz clock', 'Mechanical clock'], answer: 2, explanation: 'Quartz crystal vibrations are extremely regular, making quartz clocks far more accurate!' },
    { num: 24, topic: 'Time Measurement', q: 'Which one of the following CANNOT be used for measurement of time?', options: ['A leaking tap', 'Simple pendulum', 'Shadow of an object during the day', 'Blinking of eyes'], answer: 3, explanation: 'Blinking of eyes is NOT periodic — it happens at irregular intervals!' },
    { num: 25, topic: 'Speed Numerical', q: 'A train leaves station X at 5:00 pm and reaches station Y at midnight (12:00 am). Its speed is 90 km/h. What is the distance between X and Y?', options: ['480 km', '630 km', '800 km', '830 km'], answer: 1, explanation: 'Time = 5:00 pm to midnight = 7 hours. Distance = 90 × 7 = 630 km!' },
    { num: 26, topic: 'Speed Numerical', q: 'A horse runs a distance of 1200 m in 2 minutes. What is its speed?', options: ['6 m/s', '10 m/s', '24 m/s', '600 m/s'], answer: 1, explanation: '2 minutes = 120 seconds. Speed = 1200 m ÷ 120 s = 10 m/s!' },
    { num: 27, topic: 'Average Speed', q: 'A body covers 20 m in the 1st second, 25 m in the 2nd second, and 45 m in the 3rd second. What is its average speed?', options: ['10 m/s', '20 m/s', '30 m/s', '40 m/s'], answer: 2, explanation: 'Total distance = 20 + 25 + 45 = 90 m in 3 s → Average speed = 90 ÷ 3 = 30 m/s!' },
    { num: 28, topic: 'Rest & Motion', q: 'A car parked in a parking lot is an example of a body at:', options: ['Rest', 'Motion', 'Uniform acceleration', 'Uniform speed'], answer: 0, explanation: 'A parked car does not change position with time, so it is at rest.' },
    { num: 29, topic: 'Speed', q: 'A faster moving object covers:', options: ['Less distance in more time', 'More distance in more time', 'Less distance in less time', 'More distance in less time'], answer: 3, explanation: 'Higher speed means covering more distance in less time!' },
    {
      num: 30, topic: 'Distance-Time Graph',
      diagramSvg: `<svg viewBox="0 0 220 110" style="width:100%;max-width:220px;"><line x1="34" y1="88" x2="196" y2="88" stroke="#334155" stroke-width="2"/><line x1="34" y1="88" x2="34" y2="16" stroke="#334155" stroke-width="2"/><line x1="34" y1="48" x2="186" y2="48" stroke="#0284c7" stroke-width="3.5"/><text x="20" y="22" font-size="11" font-weight="800">s</text><text x="196" y="102" font-size="11" font-weight="800">t</text></svg>`,
      q: 'What does this Distance–Time (S–t) graph indicate?',
      options: ['uniform speed', 'body is at rest', 'non-uniform speed', 'variable speed'],
      answer: 1,
      explanation: 'Distance stays constant as time passes — the body is at rest!'
    },
    { num: 31, topic: 'Speed-Time Graph', q: 'A ball is released from the top of a smooth ramp and reaches a smooth flat horizontal surface. Which speed–time graph best represents its motion?', options: ['Constant speed then speeding up', 'Starts at 0, slopes up linearly, then becomes horizontal', 'Slopes down linearly then becomes horizontal', 'Horizontal then slopes down to 0'], answer: 1, explanation: 'On the ramp it accelerates uniformly from 0 (line slopes up); on the smooth flat surface it glides at constant speed (horizontal line)!' },
    { num: 32, topic: 'Speed-Time Graph', q: 'A car’s speed–time graph rises from 0 to a peak at 5 min, then falls back to 0 at 10 min. What happens to the TOTAL DISTANCE covered from 0 to 10 minutes?', options: ['It goes on increasing.', 'It goes on decreasing.', 'It first increases and then decreases.', 'It first decreases and then increases.'], answer: 0, explanation: 'Because speed stays positive (v > 0) the entire time, the car keeps moving forward — so total distance covered ALWAYS goes on increasing!' },
    { num: 33, topic: 'Velocity-Time Graph', q: 'A body moves with uniform velocity. Which velocity–time (v–t) graph represents this motion?', options: ['Straight line from origin sloping upward', 'Horizontal straight line parallel to time axis', 'Downward curve approaching time axis', 'Sloped line starting above origin'], answer: 1, explanation: 'Constant velocity means v stays the same over time — a horizontal line parallel to the time axis!' }
  ],

  // ALL 34 LEVEL II MCQs + 8 CASE STUDY MCQs = 42 LEVEL II QUESTIONS (Pages 54–59)
  level2: [
    { num: 1, topic: 'Rest & Motion', q: 'What do we say when a body remains in one position for a long time?', options: ['Motion', 'Rest', 'Acceleration', 'None of these'], answer: 1, explanation: 'Not changing position with time means the body is at Rest!' },
    { num: 2, topic: 'Types of Motion', q: 'An example of Oscillatory motion is:', options: ['Motion of a cycle wheel', 'Movement of a car on a straight road', 'Motion of Earth around the Sun', 'Motion of a swing'], answer: 3, explanation: 'A swing moves to-and-fro about its mean position — oscillatory motion!' },
    { num: 3, topic: 'Types of Motion', q: 'Motion of a swing is which type of motion?', options: ['Translatory', 'Rotatory', 'Oscillating', 'Vibratory'], answer: 2, explanation: 'A swing performs oscillating (oscillatory) motion!' },
    { num: 4, topic: 'Periodic Motion', q: 'Periodic motion is the motion which:', options: ['Repeats itself after a regular interval of time', 'Repeats itself after indefinite time', 'Does not repeat itself', 'Takes same time'], answer: 0, explanation: 'Periodic motion repeats identically after equal intervals of time.' },
    { num: 5, topic: 'Displacement Numerical', q: 'An object moves on a circular path of radius r. The displacement after HALF a circle would be:', options: ['Zero', 'πr', '2πr', '2r'], answer: 3, explanation: 'After half a circle, the object is on the exact opposite side — shortest straight line = diameter = 2r!' },
    { num: 6, topic: 'Distance & Displacement', q: 'In which case are the distance moved and the magnitude of displacement EQUAL?', options: ['If the car is moving on a straight road', 'If the car is moving on a circular path', 'The pendulum is moving to and fro', 'The Earth is revolving around the Sun'], answer: 0, explanation: 'Only motion along a straight line in one direction has Distance = Displacement!' },
    { num: 7, topic: 'Displacement Numerical', q: 'A student walks 3 blocks east, 2 blocks north, 1 block west, and then 2 blocks south. What is the total displacement?', options: ['2 blocks east', '2 blocks west', '8 blocks', '0'], answer: 0, explanation: '2 N and 2 S cancel out! 3 East − 1 West = 2 blocks East!' },
    { num: 8, topic: 'Speed Numerical', q: 'In 12 minutes, a car whose speed is 54 km/h travels a distance of:', options: ['10.8 km', '3.5 km', '14 km', '28 km'], answer: 0, explanation: '12 min = 12/60 = 0.2 h. Distance = 54 × 0.2 = 10.8 km!' },
    { num: 9, topic: 'Time Numerical', q: 'A train travels at 90 km/h and leaves station A at 10:00 a.m. When will it arrive at station B, 60 km away?', options: ['10:40 a.m.', '10:50 a.m.', '11:10 a.m.', '11:20 a.m.'], answer: 0, explanation: 'Time = 60 / 90 = 2/3 hour = 40 minutes → arrives at 10:40 a.m.!' },
    { num: 10, topic: 'Average Velocity', q: 'A car covers 20 km in the first hour and 30 km in the next 4 hours (same straight direction). Its average velocity is:', options: ['10 km/h', '20 km/h', '25 km/h', '15 km/h'], answer: 0, explanation: 'Total displacement = 20 + 30 = 50 km; Total time = 1 + 4 = 5 h → 50 ÷ 5 = 10 km/h!' },
    { num: 11, topic: 'Matching', q: 'Match Column I & II:\nP. Body changes position with time — (i) Non-uniform motion\nQ. Interval between two events — (ii) Motion\nR. SI unit of speed — (iii) Time\nS. Unequal distance in equal time — (iv) Metre per second', options: ['P-(iii), Q-(iv), R-(i), S-(ii)', 'P-(iii), Q-(i), R-(ii), S-(iv)', 'P-(ii), Q-(iii), R-(iv), S-(i)', 'P-(ii), Q-(iv), R-(iii), S-(i)'], answer: 2, explanation: 'P→Motion (ii), Q→Time (iii), R→m/s (iv), S→Non-uniform motion (i)!' },
    { num: 12, topic: 'Distance & Displacement', q: 'Anju walks 10 m East, 7 m South, 10 m West, and 7 m North. What are her distance covered and displacement?', options: ['0 m, 0 m', '0 m, 34 m', '34 m, 0 m', '34 m, 34 m'], answer: 2, explanation: 'Distance = 10+7+10+7 = 34 m. She returned to her exact starting spot, so Displacement = 0 m!' },
    { num: 13, topic: 'Acceleration Numerical', q: 'A bicycle travelling at 20 m/s brakes and decelerates at 5 m/s². How long does it take to stop?', options: ['4 sec', '5 sec', '3 sec', '6 sec'], answer: 0, explanation: 't = (v − u) / a = (0 − 20) / (−5) = 4 seconds!' },
    { num: 14, topic: 'Speed Formula', q: 'Which of the following relations is correct?', options: ['Speed = Distance × Time', 'Speed = Distance / Time', 'Speed = Time / Distance', 'Speed = 1 / (Distance × Time)'], answer: 1, explanation: 'Speed = Distance ÷ Time!' },
    { num: 15, topic: 'Time Instruments', q: 'Time intervals shorter than a day can be measured by using:', options: ['Clock', 'Watch', 'Stop Watch', 'Clock, watch or stop watch'], answer: 3, explanation: 'Clocks, watches, and stopwatches all measure time intervals shorter than a day.' },
    { num: 16, topic: 'Speed Numerical', q: 'If a car travels 600 m in 5 minutes, find its speed in m/s:', options: ['120 m/s', '2 m/s', '20 m/s', '12 m/s'], answer: 1, explanation: '5 minutes = 300 seconds. Speed = 600 m ÷ 300 s = 2 m/s!' },
    { num: 17, topic: 'Time Numerical', q: 'A train at 90 km/h leaves at 10:00 a.m. for a station 60 km away. Arrival time is:', options: ['10:40 a.m.', '10:50 a.m.', '11:10 a.m.', '11:20 a.m.'], answer: 0, explanation: '60 km ÷ 90 km/h = 2/3 hour = 40 min → 10:40 a.m.!' },
    { num: 18, topic: 'Pendulum', q: 'Time period is defined as:', options: ['The time taken to complete one oscillation/revolution', 'The time taken to go from one extreme to the other', 'The time taken to return to mean position from one side only', 'All of these'], answer: 0, explanation: 'Time period is the time for ONE complete oscillation (or revolution).' },
    { num: 19, topic: 'Pendulum', q: 'An oscillation is said to be complete when:', options: ['The bob starts from its mean position', 'The bob moves to one extreme and then the other extreme', 'The bob returns to its original mean position', 'The bob starts from mean position, goes to one extreme, then to the other extreme, and finally returns to mean position'], answer: 3, explanation: 'One complete oscillation is O → A → O → B → O!' },
    { num: 20, topic: 'Average Velocity', q: 'A car travels 20 km in 1 h and 30 km in 4 h along a straight road. Its average velocity is:', options: ['10 km/h', '20 km/h', '25 km/h', '15 km/h'], answer: 0, explanation: '50 km ÷ 5 h = 10 km/h!' },
    { num: 21, topic: 'Distance-Time Graph', q: 'If a distance–time graph is an inclined straight line, it indicates:', options: ['The speed of the object keeps changing', 'The object is moving with a constant speed', 'The object is not moving', 'None of these'], answer: 1, explanation: 'A straight slanted S-t line has constant slope → constant speed!' },
    { num: 22, topic: 'Distance-Time Graph', q: 'Which distance–time graph shows a truck moving with a speed that is NOT constant?', options: ['Straight line sloping upward from y-intercept', 'Horizontal straight line', 'Upward-curving line (changing slope)', 'Straight line sloping upward from origin'], answer: 2, explanation: 'A curved line has a changing slope, meaning non-uniform (changing) speed!' },
    {
      num: 23, topic: 'Distance-Time Graph',
      diagramSvg: `<svg viewBox="0 0 220 110" style="width:100%;max-width:220px;"><line x1="34" y1="90" x2="196" y2="90" stroke="#334155" stroke-width="2"/><line x1="34" y1="90" x2="34" y2="14" stroke="#334155" stroke-width="2"/><line x1="34" y1="90" x2="128" y2="18" stroke="#ef4444" stroke-width="3"/><text x="136" y="24" font-size="11" font-weight="800" fill="#dc2626">A</text><line x1="34" y1="90" x2="184" y2="52" stroke="#0284c7" stroke-width="3"/><text x="190" y="54" font-size="11" font-weight="800" fill="#0284c7">B</text></svg>`,
      q: 'In the given distance–time graph for vehicles A and B, which one is moving faster?',
      options: ['A', 'B', 'Both fast simultaneously', 'Cannot say anything'],
      answer: 0,
      explanation: 'Line A has a steeper slope than line B, so vehicle A is moving faster!'
    },
    { num: 24, topic: 'Distance-Time Graph', q: 'The distance–time graph for a particle moving at constant speed is a straight line ________ to the time axis:', options: ['parallel', 'perpendicular', 'aligned', 'inclined'], answer: 3, explanation: 'Constant speed produces a straight line inclined (slanted) to the time axis!' },
    { num: 25, topic: 'Distance-Time Graph', q: 'A distance–time graph can be used to find:', options: ['Distance moved at any instant of time', 'Speed of the object', 'Distance moved during definite time intervals', 'All of these'], answer: 3, explanation: 'An S-t graph gives instantaneous position, interval distance, AND speed!' },
    { num: 26, topic: 'Distance-Time Graph', q: 'What do you infer if S–t graphs of two cyclists meet at a point?', options: ['They collide', 'They pass each other', 'They are at rest', 'They are starting from rest'], answer: 1, explanation: 'Same position at the same time means one cyclist overtakes/passes the other!' },
    { num: 27, topic: 'Distance-Time Graph', q: 'Name the physical quantity which we get from the slope of an S–t graph:', options: ['Speed', 'Displacement', 'Distance', 'Time'], answer: 0, explanation: 'Slope of S–t graph = ΔDistance / ΔTime = Speed!' },
    { num: 28, topic: 'Distance-Time Graph', q: 'The S–t graph for uniform speed is:', options: ['Horizontal straight line', 'Straight line from origin sloping upward', 'Upward-curving line', 'Downward-curving line'], answer: 1, explanation: 'Uniform speed gives a straight line sloping upward from the origin!' },
    { num: 29, topic: 'Displacement-Time Graph', q: 'A toy car moves: (0s, 0m) → (10s, 5m) → (20s, 7m) → (30s, 10m) → (40s, 7m). Which statement is correct?', options: ['Slowest during first 10 seconds', 'Slowest between 10 to 20 seconds', 'Fastest during first 10 seconds', 'Both B and C'], answer: 3, explanation: 'Speeds: 0–10s = 5/10 = 0.5 m/s (fastest!); 10–20s = 2/10 = 0.2 m/s (slowest!); 20–30s = 0.3 m/s. So BOTH B and C are true!' },
    {
      num: 30, topic: 'Velocity-Time Graph Area',
      diagramSvg: `<svg viewBox="0 0 220 115" style="width:100%;max-width:220px;"><line x1="36" y1="92" x2="196" y2="92" stroke="#334155" stroke-width="2"/><line x1="36" y1="92" x2="36" y2="14" stroke="#334155" stroke-width="2"/><polygon points="36,92 156,92 156,28" fill="#0ea5e9" opacity="0.22"/><line x1="36" y1="92" x2="156" y2="28" stroke="#0284c7" stroke-width="3.5"/><line x1="156" y1="28" x2="156" y2="92" stroke="#64748b" stroke-dasharray="4 3"/><text x="20" y="32" font-size="10.5" font-weight="800">4</text><text x="156" y="106" text-anchor="middle" font-size="10.5" font-weight="800">2 s</text><text x="108" y="76" font-size="10" font-weight="800" fill="#0369a1">Area = ?</text></svg>`,
      q: 'From the Velocity–Time graph (straight line from (0,0) to (2 s, 4 m/s)), find the displacement of the car in 2 seconds:',
      options: ['1 m', '2 m', '4 m', '8 m'],
      answer: 2,
      explanation: 'Displacement = Area of triangle = ½ × base × height = ½ × 2 s × 4 m/s = 4 m!'
    },
    { num: 31, topic: 'Average Speed Numerical', q: 'A boy goes to school at 3 km/h and returns home at 2 km/h, taking 1 hour in total. Find the distance between his house and school:', options: ['1.1 km', '1.2 km', '2.5 km', '3.6 km'], answer: 1, explanation: 'd/3 + d/2 = 1 → 5d/6 = 1 → d = 6/5 = 1.2 km!' },
    { num: 32, topic: 'Distance-Time Graph', q: 'Two friends A and B cover 30 km. A starts at 10:00 a.m.; B starts at 10:30 a.m. with a steeper straight line and crosses A’s line at 11:20 a.m. Which is true?', options: ['A and B move with the same speed', 'B moves with non-uniform speed', 'A completes his journey early', 'B overtakes A at 11:20 a.m.'], answer: 3, explanation: 'Because B’s line crosses A’s line at 11:20 a.m. with a steeper slope, B overtakes A at 11:20 a.m.!' },
    { num: 33, topic: 'Velocity-Time Graph • NSO-2022', q: 'A ball slides down a sloping runway and reaches a smooth flat surface. Which v–t graph best represents its motion?', options: ['Starts positive, slopes down, then horizontal', 'Starts at 0, slopes linearly upward, then horizontal', 'Horizontal then slopes down to 0', 'Horizontal then slopes upward'], answer: 1, explanation: 'Speed increases uniformly down the slope (upward straight line), then stays constant on the smooth flat surface (horizontal line)!' },
    { num: 34, topic: 'Uniform Motion • NSO-2016', q: 'Which of the following statements does NOT illustrate uniform motion?', options: ['A boy runs 50 m along a straight track at constant speed', 'A stone is thrown upwards with a speed of 10 m/s', 'A ball moves along a frictionless surface without external force', 'An aeroplane flying with constant speed of 250 m/s at 1000 m altitude'], answer: 1, explanation: 'A stone thrown upward slows down due to gravity (g = 9.8 m/s²), so its motion is NON-uniform!' },
    {
      num: 35, topic: 'Case Study 1 • Two Cyclists',
      caseStudy: 'Cyclist A moves at a constant speed of 10 m/s. Cyclist B moves with variable speed (slow at first, then faster) and B’s distance–time graph intersects A’s graph at t = 20 seconds.',
      q: 'What does the intersection point of their distance–time graphs at t = 20 s indicate?',
      options: ['Both cyclists stopped', 'Both cyclists are at the exact same position at t = 20 s', 'Cyclist A is ahead of B', 'Both have the same constant speed'],
      answer: 1,
      explanation: 'An intersection on an S–t graph means both cyclists are at the same point at that instant!'
    },
    {
      num: 36, topic: 'Case Study 1 • Two Cyclists',
      caseStudy: 'Cyclist A moves at constant 10 m/s. Cyclist B starts slower, accelerates faster, and catches up to A at t = 20 s.',
      q: 'Who is moving faster at t = 20 seconds, and whose speed is non-uniform?',
      options: ['Cyclist A is faster; A is non-uniform', 'Cyclist B is faster; B is non-uniform', 'Both same speed; A is non-uniform', 'Cyclist A is faster; B is non-uniform'],
      answer: 1,
      explanation: 'To catch up from behind, Cyclist B must have a steeper slope (faster speed) at t = 20 s, and B has variable (non-uniform) speed!'
    },
    {
      num: 37, topic: 'Case Study 1 • Two Cyclists',
      caseStudy: 'Cyclist A moves at 10 m/s and covers 200 m in 20 s. Cyclist B’s graph intersects A’s graph at t = 20 s.',
      q: 'What is Cyclist B’s distance at t = 20 seconds?',
      options: ['100 m', '150 m', '200 m', '250 m'],
      answer: 2,
      explanation: 'Since their graphs intersect at t = 20 s, both have covered the exact same distance: 200 m!'
    },
    {
      num: 38, topic: 'Case Study 2 • Car & Bus',
      caseStudy: 'A car accelerates uniformly from 0 to 20 m/s in 10 seconds. A bus moves at a constant speed of 15 m/s for the first 10 seconds. After 10 seconds, the car overtakes the bus.',
      q: 'What is the acceleration of the car?',
      options: ['1.5 m/s²', '2 m/s²', '10 m/s²', '20 m/s²'],
      answer: 1,
      explanation: 'a = (v − u) / t = (20 − 0) / 10 = 2 m/s²!'
    },
    {
      num: 39, topic: 'Case Study 2 • Car & Bus',
      caseStudy: 'In the first 10 s: Car goes from 0 to 20 m/s (distance = ½ × 10 × 20 = 100 m). Bus cruises at 15 m/s (distance = 15 × 10 = 150 m).',
      q: 'Which vehicle covers MORE distance in the first 10 seconds?',
      options: ['Car (100 m)', 'Bus (150 m)', 'Both cover equal distance', 'Neither moves'],
      answer: 1,
      explanation: 'The bus covers 150 m while the car covers 100 m during the first 10 seconds!'
    },
    {
      num: 40, topic: 'Case Study 2 • Car & Bus',
      caseStudy: 'The bus moves at a constant speed of 15 m/s, while the car reaches 20 m/s at t = 10 s.',
      q: 'Why does the car overtake the bus after 10 seconds?',
      options: ['The bus stops suddenly', 'After 10 s, the car’s speed (20 m/s) is greater than the bus’s speed (15 m/s)', 'The car has larger wheels', 'Gravity pulls the car'],
      answer: 1,
      explanation: 'Once the car’s speed exceeds the bus’s constant 15 m/s, the car rapidly closes the gap and overtakes the bus!'
    },
    {
      num: 41, topic: 'Acceleration Numerical',
      q: 'A bus starting from rest reaches 30 m/s in 15 seconds. What is its acceleration? (Textbook Numerical #5)',
      options: ['1 m/s²', '2 m/s²', '3 m/s²', '4 m/s²'],
      answer: 1,
      explanation: 'a = (30 − 0) / 15 = 2 m/s²!'
    },
    {
      num: 42, topic: 'Acceleration Numerical',
      q: 'A body accelerates at 2 m/s² for 6 seconds from an initial velocity of 5 m/s. Find its final velocity (v = u + at). (Textbook Numerical #6)',
      options: ['11 m/s', '12 m/s', '17 m/s', '30 m/s'],
      answer: 2,
      explanation: 'v = u + at = 5 + (2 × 6) = 5 + 12 = 17 m/s!'
    }
  ]
};
