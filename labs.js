// Interactive Physics Labs & Simulations for Physics Quest

window.PhysicsLabs = (function () {
  let bellInterval = null;
  let audioCtx = null;

  function playBellDing(muted) {
    if (muted) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1480, now);
      osc.frequency.exponentialRampToValueAtTime(1220, now + 0.14);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.19);
    } catch (e) {}
  }

  function cleanup() {
    if (bellInterval) {
      clearInterval(bellInterval);
      bellInterval = null;
    }
  }

  function renderElectricCurrentLabs(container, isMutedFn, completeLabFn) {
    cleanup();
    container.innerHTML = `
      <div class="labs-stack">
        <!-- LAB 1: LIVE CIRCUIT BUILDER -->
        <section class="lab-card">
          <div class="lab-header">
            <div>
              <h3>💡 Lab 1: Live Electric Circuit Builder</h3>
              <p>Flip the switch, test conductors vs insulators, and add cells to see how brightly the bulb glows!</p>
            </div>
            <span class="quiz-xp-badge">Hands-On Simulator</span>
          </div>
          <div class="lab-grid">
            <div class="lab-stage" id="circuit-stage"></div>
            <div class="lab-controls">
              <div class="control-group">
                <label><span>1. Switch Position</span><span id="lbl-switch">OPEN (OFF)</span></label>
                <div class="control-pills">
                  <button class="ctrl-pill active" data-sw="off">OFF (Open)</button>
                  <button class="ctrl-pill" data-sw="on">ON (Closed)</button>
                </div>
              </div>
              <div class="control-group">
                <label><span>2. Test Material in Circuit</span><span id="lbl-mat">Copper Wire</span></label>
                <div class="control-pills">
                  <button class="ctrl-pill active" data-mat="copper">Copper (Conductor)</button>
                  <button class="ctrl-pill" data-mat="iron">Iron Pin (Conductor)</button>
                  <button class="ctrl-pill" data-mat="wood">Wood (Insulator)</button>
                  <button class="ctrl-pill" data-mat="plastic">Plastic (Insulator)</button>
                </div>
              </div>
              <div class="control-group">
                <label><span>3. Number of Cells (Battery)</span><span id="lbl-cells">1 Cell (1.5V)</span></label>
                <div class="control-pills">
                  <button class="ctrl-pill active" data-cells="1">1 Cell</button>
                  <button class="ctrl-pill" data-cells="2">2 Cells (Brighter!)</button>
                </div>
              </div>
              <div class="lab-status" id="circuit-status">Flip the switch ON to close the circuit!</div>
            </div>
          </div>
        </section>

        <!-- LAB 2: WORKING ELECTRIC BELL SIMULATOR -->
        <section class="lab-card">
          <div class="lab-header">
            <div>
              <h3>🔔 Lab 2: Working Electric Bell (Make-and-Break!)</h3>
              <p>Press the bell button to watch the electromagnet pull the iron armature, strike the gong, break the circuit, and repeat!</p>
            </div>
            <span class="quiz-xp-badge">Magnetic Effect • Live Sound</span>
          </div>
          <div class="lab-grid">
            <div class="lab-stage light-stage" id="bell-stage"></div>
            <div class="lab-controls">
              <button class="btn btn-primary" id="btn-bell-toggle" style="width:100%;padding:14px;font-size:1.05rem;">
                🔔 Press Bell Switch (Ring!)
              </button>
              <div class="control-group">
                <label><span>Live Make-and-Break Cycle</span></label>
                <div id="bell-step-text" style="font-size:0.9rem;color:#334155;font-weight:600;">
                  Switch is OPEN. Press the button to send current through the coil!
                </div>
              </div>
              <div class="lab-status" id="bell-status">
                <strong>Textbook Fact:</strong> The coil is an electromagnet — it only attracts the iron armature while current flows!
              </div>
            </div>
          </div>
        </section>

        <!-- LAB 3: FORMULA I = Q/t & SAFETY FUSE DEMO -->
        <section class="lab-card">
          <div class="lab-header">
            <div>
              <h3>🛡️ Lab 3: Current Formula (I = Q / t) & Safety Fuse Lab</h3>
              <p>Slide Charge (Q) and Time (t) to calculate Current (I). Push current above 5 A to see the safety fuse melt and save the circuit!</p>
            </div>
            <span class="quiz-xp-badge">Heating Effect & Numericals</span>
          </div>
          <div class="lab-grid">
            <div class="lab-stage" id="fuse-stage"></div>
            <div class="lab-controls">
              <div class="control-group">
                <label><span>Electric Charge (Q)</span><span id="val-q">20 C</span></label>
                <input type="range" id="rng-q" min="5" max="60" value="20" step="5" />
              </div>
              <div class="control-group">
                <label><span>Time Taken (t)</span><span id="val-t">5 s</span></label>
                <input type="range" id="rng-t" min="2" max="10" value="5" step="1" />
              </div>
              <div class="lab-status" id="fuse-status">
                I = Q / t = 20 / 5 = <strong>4.0 A</strong> — Safe! Bulb glows normally.
              </div>
              <button class="btn btn-amber" id="btn-reset-fuse" style="display:none;width:100%;">
                🔧 Replace Melted Fuse Wire
              </button>
            </div>
          </div>
        </section>
      </div>
    `;

    // ---- LAB 1 LOGIC ----
    let swOn = false;
    let mat = 'copper';
    let cells = 1;

    function updateCircuit() {
      const isConductor = mat === 'copper' || mat === 'iron';
      const flowing = swOn && isConductor;
      const glowRadius = flowing ? (cells === 2 ? 42 : 26) : 0;
      const bulbFill = flowing ? (cells === 2 ? '#fef08a' : '#fde68a') : '#334155';
      const flowClass = flowing ? (cells === 2 ? 'current-flow-fast' : 'current-flow-anim') : '';

      document.getElementById('lbl-switch').textContent = swOn ? 'CLOSED (ON)' : 'OPEN (OFF)';
      document.getElementById('lbl-mat').textContent =
        mat === 'copper' ? 'Copper Wire' : mat === 'iron' ? 'Iron Safety Pin' : mat === 'wood' ? 'Wooden Stick' : 'Plastic Ruler';
      document.getElementById('lbl-cells').textContent = cells === 2 ? '2 Cells (3.0V)' : '1 Cell (1.5V)';

      const matColor = mat === 'copper' ? '#f59e0b' : mat === 'iron' ? '#94a3b8' : mat === 'wood' ? '#a16207' : '#ec4899';

      document.getElementById('circuit-stage').innerHTML = `
        <svg viewBox="0 0 380 230" style="width:100%;max-width:390px;">
          <!-- Main Wire Loop -->
          <rect x="48" y="38" width="284" height="154" rx="18" fill="none" stroke="#475569" stroke-width="6"/>
          ${flowing ? `<rect x="48" y="38" width="284" height="154" rx="18" fill="none" stroke="#38bdf8" stroke-width="4" class="${flowClass}"/>` : ''}

          <!-- Battery on Left -->
          <rect x="26" y="76" width="44" height="78" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
          <line x1="34" y1="95" x2="62" y2="95" stroke="#38bdf8" stroke-width="3.5"/>
          <line x1="40" y1="106" x2="56" y2="106" stroke="#f87171" stroke-width="6"/>
          ${cells === 2 ? `
            <line x1="34" y1="124" x2="62" y2="124" stroke="#38bdf8" stroke-width="3.5"/>
            <line x1="40" y1="135" x2="56" y2="135" stroke="#f87171" stroke-width="6"/>
          ` : ''}
          <text x="48" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#cbd5e1">${cells === 2 ? '2 Cells' : '1 Cell'}</text>

          <!-- Test Material on Top -->
          <rect x="140" y="24" width="100" height="28" rx="8" fill="${matColor}" stroke="#fff" stroke-width="2"/>
          <text x="190" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${mat.toUpperCase()}</text>

          <!-- Bulb on Right -->
          ${flowing ? `<circle cx="332" cy="115" r="${glowRadius}" fill="#fde047" opacity="0.35"/>` : ''}
          <circle cx="332" cy="115" r="24" fill="${bulbFill}" stroke="${flowing ? '#facc15' : '#94a3b8'}" stroke-width="3"/>
          <path d="M322 118 L327 104 L332 114 L337 104 L342 118" fill="none" stroke="${flowing ? '#ea580c' : '#64748b'}" stroke-width="2.5"/>
          <text x="332" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#fde047">${flowing ? (cells === 2 ? 'BRIGHT!' : 'GLOWING') : 'OFF'}</text>

          <!-- Switch on Bottom -->
          <rect x="148" y="176" width="84" height="32" fill="#0f172a"/>
          <circle cx="158" cy="192" r="5" fill="#fff"/>
          <circle cx="222" cy="192" r="5" fill="#fff"/>
          <line x1="158" y1="192" x2="${swOn ? 222 : 214}" y2="${swOn ? 192 : 168}" stroke="${swOn ? '#34d399' : '#f87171'}" stroke-width="4.5" stroke-linecap="round"/>
          <text x="190" y="218" text-anchor="middle" font-size="11" font-weight="800" fill="${swOn ? '#34d399' : '#f87171'}">SWITCH: ${swOn ? 'CLOSED' : 'OPEN'}</text>
        </svg>
      `;

      const status = document.getElementById('circuit-status');
      if (flowing) {
        status.className = 'lab-status success';
        status.innerHTML = cells === 2
          ? '⚡ <strong>Super Bright!</strong> Closed circuit + conductor + 2 cells pushes stronger current!'
          : '💡 <strong>Bulb is Glowing!</strong> The circuit is closed and the conductor allows electric current to flow.';
        completeLabFn('ec-circuit', 15, 'Completed Live Circuit Lab!');
      } else if (!swOn) {
        status.className = 'lab-status';
        status.innerHTML = '🔓 <strong>Open Circuit:</strong> Switch is OFF, so no current can flow.';
      } else {
        status.className = 'lab-status danger';
        status.innerHTML = `🚫 <strong>Blocked by Insulator!</strong> ${mat === 'wood' ? 'Wood' : 'Plastic'} does not allow electric current to pass.`;
      }
    }

    container.querySelectorAll('[data-sw]').forEach(btn => {
      btn.onclick = () => {
        container.querySelectorAll('[data-sw]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        swOn = btn.dataset.sw === 'on';
        updateCircuit();
      };
    });
    container.querySelectorAll('[data-mat]').forEach(btn => {
      btn.onclick = () => {
        container.querySelectorAll('[data-mat]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        mat = btn.dataset.mat;
        updateCircuit();
      };
    });
    container.querySelectorAll('[data-cells]').forEach(btn => {
      btn.onclick = () => {
        container.querySelectorAll('[data-cells]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        cells = Number(btn.dataset.cells);
        updateCircuit();
      };
    });
    updateCircuit();

    // ---- LAB 2 LOGIC: ELECTRIC BELL ----
    let ringing = false;
    let bellPhase = 0; // 0 = rest, 1 = magnetized & strike

    function drawBell() {
      const pulled = ringing && bellPhase === 1;
      document.getElementById('bell-stage').innerHTML = `
        <svg viewBox="0 0 380 220" style="width:100%;max-width:390px;">
          <!-- Electromagnet Coils -->
          <rect x="44" y="54" width="76" height="32" rx="6" fill="${pulled ? '#3b82f6' : '#94a3b8'}" stroke="#1e293b" stroke-width="2.5"/>
          <rect x="44" y="114" width="76" height="32" rx="6" fill="${pulled ? '#3b82f6' : '#94a3b8'}" stroke="#1e293b" stroke-width="2.5"/>
          <rect x="30" y="54" width="18" height="92" rx="4" fill="#475569"/>
          <!-- Copper Coil Windings -->
          <g stroke="#d97706" stroke-width="3">
            <line x1="56" y1="52" x2="56" y2="88"/><line x1="70" y1="52" x2="70" y2="88"/><line x1="84" y1="52" x2="84" y2="88"/><line x1="98" y1="52" x2="98" y2="88"/>
            <line x1="56" y1="112" x2="56" y2="148"/><line x1="70" y1="112" x2="70" y2="148"/><line x1="84" y1="112" x2="84" y2="148"/><line x1="98" y1="112" x2="98" y2="148"/>
          </g>
          <text x="80" y="170" text-anchor="middle" font-size="11" font-weight="800" fill="${pulled ? '#2563eb' : '#475569'}">
            ${pulled ? '⚡ MAGNETIZED!' : 'Electromagnet'}
          </text>

          <!-- Magnetic Pull Arrows -->
          ${pulled ? `<text x="132" y="106" font-size="18" font-weight="900" fill="#2563eb">←</text>` : ''}

          <!-- Contact Screw -->
          <line x1="196" y1="130" x2="228" y2="130" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>
          <text x="220" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">
            ${pulled ? 'Circuit BROKEN!' : 'Contact Closed'}
          </text>

          <!-- Iron Armature & Hammer -->
          <g transform="translate(${pulled ? -16 : 0}, 0)" style="transition: transform 0.1s ease;">
            <rect x="164" y="42" width="14" height="118" rx="5" fill="#64748b" stroke="#1e293b" stroke-width="2"/>
            <line x1="178" y1="74" x2="262" y2="74" stroke="#475569" stroke-width="5"/>
            <circle cx="266" cy="74" r="11" fill="#1e293b"/>
          </g>

          <!-- Metal Gong -->
          <circle cx="308" cy="86" r="44" fill="#fbbf24" stroke="#b45309" stroke-width="4"/>
          <circle cx="308" cy="86" r="10" fill="#b45309"/>
          <text x="308" y="148" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Gong</text>

          <!-- Sound Rings -->
          ${pulled ? `
            <path d="M356 62 Q370 86 356 110" fill="none" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M364 52 Q382 86 364 120" fill="none" stroke="#f97316" stroke-width="2.5" stroke-linecap="round"/>
            <text x="310" y="32" text-anchor="middle" font-size="14" font-weight="900" fill="#ea580c">DING! 🔊</text>
          ` : ''}
        </svg>
      `;

      const stepEl = document.getElementById('bell-step-text');
      if (!ringing) {
        stepEl.innerHTML = 'Switch is OPEN. Press the button to start the make-and-break cycle!';
      } else if (pulled) {
        stepEl.innerHTML = '1️⃣ Current flows → Coil becomes <strong>Electromagnet</strong> → Pulls armature → <strong>Hammer hits Gong (DING!)</strong> → Circuit breaks!';
      } else {
        stepEl.innerHTML = '2️⃣ Circuit broken → Coil <strong>loses magnetism</strong> → Spring pulls armature back → Contact closes again!';
      }
    }

    const bellBtn = document.getElementById('btn-bell-toggle');
    bellBtn.onclick = () => {
      ringing = !ringing;
      if (ringing) {
        bellBtn.textContent = '⏹️ Release Bell Switch (Stop)';
        bellBtn.className = 'btn btn-emerald';
        bellPhase = 1;
        drawBell();
        playBellDing(isMutedFn());
        completeLabFn('ec-bell', 15, 'Tested Electric Bell Lab!');
        bellInterval = setInterval(() => {
          bellPhase = bellPhase === 1 ? 0 : 1;
          drawBell();
          if (bellPhase === 1) playBellDing(isMutedFn());
        }, 320);
      } else {
        cleanup();
        bellBtn.textContent = '🔔 Press Bell Switch (Ring!)';
        bellBtn.className = 'btn btn-primary';
        bellPhase = 0;
        drawBell();
      }
    };
    drawBell();

    // ---- LAB 3 LOGIC: FORMULA & SAFETY FUSE ----
    let fuseBlown = false;
    const rngQ = document.getElementById('rng-q');
    const rngT = document.getElementById('rng-t');
    const btnResetFuse = document.getElementById('btn-reset-fuse');

    function updateFuseLab() {
      const Q = Number(rngQ.value);
      const t = Number(rngT.value);
      const I = +(Q / t).toFixed(2);
      document.getElementById('val-q').textContent = `${Q} C`;
      document.getElementById('val-t').textContent = `${t} s`;

      if (I > 5.0) {
        fuseBlown = true;
        completeLabFn('ec-fuse', 15, 'Triggered Safety Fuse Lab!');
      }

      const stage = document.getElementById('fuse-stage');
      const status = document.getElementById('fuse-status');
      btnResetFuse.style.display = fuseBlown ? 'inline-flex' : 'none';

      const heatColor = fuseBlown ? '#475569' : I >= 4 ? '#f97316' : '#38bdf8';

      stage.innerHTML = `
        <svg viewBox="0 0 380 210" style="width:100%;max-width:390px;">
          <!-- Formula Readout -->
          <rect x="20" y="14" width="340" height="44" rx="10" fill="#1e293b" stroke="#334155"/>
          <text x="190" y="42" text-anchor="middle" font-size="16" font-weight="800" fill="${fuseBlown ? '#f87171' : '#38bdf8'}">
            I = Q / t = ${Q} C ÷ ${t} s = ${I} A ${fuseBlown ? '(OVERLOAD!)' : ''}
          </text>

          <!-- Fuse Holder -->
          <line x1="36" y1="126" x2="115" y2="126" stroke="${heatColor}" stroke-width="5"/>
          <line x1="265" y1="126" x2="344" y2="126" stroke="${heatColor}" stroke-width="5"/>
          <rect x="115" y="96" width="32" height="60" rx="6" fill="#cbd5e1"/>
          <rect x="233" y="96" width="32" height="60" rx="6" fill="#cbd5e1"/>
          <rect x="147" y="106" width="86" height="40" rx="4" fill="rgba(255,255,255,0.12)" stroke="#94a3b8" stroke-width="2"/>

          ${fuseBlown ? `
            <line x1="147" y1="126" x2="176" y2="132" stroke="#ef4444" stroke-width="3"/>
            <line x1="204" y1="120" x2="233" y2="126" stroke="#ef4444" stroke-width="3"/>
            <text x="190" y="131" text-anchor="middle" font-size="18">💥</text>
            <text x="190" y="182" text-anchor="middle" font-size="13" font-weight="800" fill="#f87171">FUSE MELTED! Circuit Broken Safely!</text>
          ` : `
            <line x1="147" y1="126" x2="233" y2="126" stroke="${I >= 4 ? '#fb923c' : '#fde047'}" stroke-width="${I >= 4 ? 4 : 3}"/>
            <text x="190" y="182" text-anchor="middle" font-size="12.5" font-weight="700" fill="#a7f3d0">Fuse Limit: 5.0 A • Current Flowing Safely</text>
          `}
        </svg>
      `;

      if (fuseBlown) {
        status.className = 'lab-status danger';
        status.innerHTML = `🔥 <strong>Fuse Melted at ${I} A!</strong> Excess current heated the lead-tin fuse wire past its low melting point and broke the circuit to prevent fire!`;
      } else if (I >= 4) {
        status.className = 'lab-status';
        status.innerHTML = `⚠️ <strong>Getting Warm (${I} A)!</strong> Push current above 5.0 A (increase Q or decrease t) to see the fuse protect the home!`;
      } else {
        status.className = 'lab-status success';
        status.innerHTML = `✅ <strong>Safe Current: ${I} A.</strong> Notice how I = Q ÷ t!`;
      }
    }

    rngQ.oninput = updateFuseLab;
    rngT.oninput = updateFuseLab;
    btnResetFuse.onclick = () => {
      fuseBlown = false;
      rngQ.value = 20;
      rngT.value = 5;
      updateFuseLab();
    };
    updateFuseLab();
  }

  function renderHeatLabs(container, completeLabFn) {
    cleanup();
    container.innerHTML = `
      <div class="labs-stack">
        <!-- LAB 1: TRIPLE-SCALE THERMOMETER -->
        <section class="lab-card">
          <div class="lab-header">
            <div>
              <h3>🌡️ Lab 1: Triple-Scale Thermometer Lab (°C, °F & K)</h3>
              <p>Slide from −40°C to 110°C to see instant Fahrenheit & Kelvin conversions — including the famous −40°C = −40°F match!</p>
            </div>
            <span class="quiz-xp-badge">Hands-On Lab • +15 XP</span>
          </div>
          <div class="lab-grid">
            <div class="lab-stage light-stage" id="temp-stage"></div>
            <div class="lab-controls">
              <div class="control-group">
                <label><span>Celsius (°C)</span><span id="lbl-c">37 °C</span></label>
                <input type="range" id="rng-c" min="-40" max="110" value="37" />
              </div>
              <div class="control-pills">
                <button class="ctrl-pill" data-preset="-40">🧊 −40°C (= −40°F!)</button>
                <button class="ctrl-pill" data-preset="0">❄️ Ice (0°C)</button>
                <button class="ctrl-pill" data-preset="37">🩺 Body (37°C)</button>
                <button class="ctrl-pill" data-preset="100">💨 Boiling (100°C)</button>
              </div>
              <div class="lab-status success" id="temp-status"></div>
            </div>
          </div>
        </section>

        <!-- LAB 2: SEA BREEZE & LAND BREEZE SIMULATOR -->
        <section class="lab-card">
          <div class="lab-header">
            <div>
              <h3>🌊 Lab 2: Live Sea Breeze & Land Breeze Simulator</h3>
              <p>Switch between Daytime and Nighttime to see how unequal heating of land and sea flips the convection wind!</p>
            </div>
            <span class="quiz-xp-badge">Convection Currents • +15 XP</span>
          </div>
          <div class="lab-grid">
            <div class="lab-stage" id="breeze-stage"></div>
            <div class="lab-controls">
              <div class="control-group">
                <label><span>Time of Day</span><span id="lbl-breeze">☀️ Daytime (Sea Breeze)</span></label>
                <div class="control-pills">
                  <button class="ctrl-pill active" data-breeze="day">☀️ Daytime (Sea Breeze)</button>
                  <button class="ctrl-pill" data-breeze="night">🌙 Nighttime (Land Breeze)</button>
                </div>
              </div>
              <div class="lab-status success" id="breeze-status"></div>
            </div>
          </div>
        </section>

        <!-- LAB 3: THERMOS FLASK X-RAY INSPECTOR -->
        <section class="lab-card">
          <div class="lab-header">
            <div>
              <h3>🫖 Lab 3: Thermos Flask X-Ray Inspector</h3>
              <p>Inspect each protective layer of a vacuum flask to see how it stops Conduction, Convection, and Radiation!</p>
            </div>
            <span class="quiz-xp-badge">Blocking All 3 Modes • +15 XP</span>
          </div>
          <div class="lab-grid">
            <div class="lab-stage light-stage" id="thermos-stage"></div>
            <div class="lab-controls">
              <div class="control-group">
                <label><span>Inspect Flask Layer</span><span id="lbl-layer">Vacuum Gap</span></label>
                <div class="control-pills">
                  <button class="ctrl-pill" data-layer="cork">🪵 Cork / Plastic Stopper</button>
                  <button class="ctrl-pill active" data-layer="vacuum">🫧 Double-Wall Vacuum</button>
                  <button class="ctrl-pill" data-layer="silver">✨ Silvered Glass Walls</button>
                </div>
              </div>
              <div class="lab-status success" id="thermos-status"></div>
            </div>
          </div>
        </section>
      </div>
    `;

    // LAB 1: THERMOMETER
    const rng = document.getElementById('rng-c');
    const updateTemp = (fromUser) => {
      const c = Number(rng.value);
      const f = ((c * 9) / 5 + 32).toFixed(1);
      const k = (c + 273.15).toFixed(1);
      document.getElementById('lbl-c').textContent = `${c} °C`;
      const h = 16 + ((c + 40) / 150) * 124;
      const note =
        c === -40 ? '🎯 −40°C = −40°F! The exact point where Celsius & Fahrenheit meet!'
        : c === 0 ? '❄️ Freezing point of water (0°C = 32°F = 273.15 K)!'
        : c === 37 ? '🩺 Normal human body temperature (37°C = 98.6°F = 310.15 K)!'
        : c === 100 ? '💨 Boiling point of water (100°C = 212°F = 373.15 K)!'
        : c < 0 ? 'Freezing cold below 0°C!' : c < 30 ? 'Cool / room temperature' : c <= 42 ? 'Clinical thermometer range (35–42°C)' : 'Hot! Needs a Lab or Digital thermometer!';

      document.getElementById('temp-stage').innerHTML = `
        <svg viewBox="0 0 340 200" style="width:100%;max-width:340px;">
          <rect x="64" y="18" width="24" height="142" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
          <rect x="70" y="${156 - h}" width="12" height="${h}" rx="6" fill="#ef4444"/>
          <circle cx="76" cy="166" r="18" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <text x="126" y="60" font-size="22" font-weight="800" fill="#dc2626">${c} °C</text>
          <text x="126" y="98" font-size="18" font-weight="700" fill="#ea580c">${f} °F</text>
          <text x="126" y="136" font-size="18" font-weight="700" fill="#0284c7">${k} K</text>
          <text x="126" y="168" font-size="10.5" font-weight="700" fill="#475569">T_C/5 = (T_F−32)/9 = (T_K−273.15)/5</text>
        </svg>
      `;
      document.getElementById('temp-status').innerHTML = `<strong>${note}</strong>`;
      if (fromUser && completeLabFn) completeLabFn('ht-thermometer', 15, 'Mastered Triple-Scale Thermometer Lab!');
    };
    rng.oninput = () => updateTemp(true);
    container.querySelectorAll('[data-preset]').forEach(btn => {
      btn.onclick = () => {
        rng.value = btn.dataset.preset;
        updateTemp(true);
      };
    });
    updateTemp(false);

    // LAB 2: SEA & LAND BREEZE
    let breezeMode = 'day';
    const updateBreeze = (fromUser) => {
      const isDay = breezeMode === 'day';
      document.getElementById('lbl-breeze').textContent = isDay ? '☀️ Daytime (Sea Breeze)' : '🌙 Nighttime (Land Breeze)';
      document.getElementById('breeze-stage').innerHTML = `
        <svg viewBox="0 0 380 210" style="width:100%;max-width:390px;">
          <rect x="0" y="0" width="380" height="210" rx="12" fill="${isDay ? '#0ea5e9' : '#0f172a'}"/>
          <circle cx="${isDay ? 72 : 310}" cy="44" r="22" fill="${isDay ? '#fde047' : '#e2e8f0'}"/>
          <rect x="0" y="150" width="190" height="60" fill="${isDay ? '#f59e0b' : '#475569'}"/>
          <rect x="190" y="150" width="190" height="60" fill="${isDay ? '#0284c7' : '#1d4ed8'}"/>
          <text x="95" y="185" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${isDay ? '🔥 HOT LAND' : '❄️ COOL LAND'}</text>
          <text x="285" y="185" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${isDay ? '💧 COOL SEA' : '🌊 WARM SEA'}</text>
          ${isDay ? `
            <path d="M95 142 Q95 62 285 68" fill="none" stroke="#ef4444" stroke-width="4" class="current-flow-anim"/>
            <path d="M285 134 L106 134" fill="none" stroke="#bae6fd" stroke-width="4.5" class="current-flow-anim"/>
            <polygon points="106,126 92,134 106,142" fill="#bae6fd"/>
            <text x="190" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fef08a">Warm air rises over land → flows toward sea</text>
            <text x="190" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">← Cool SEA BREEZE blows to Land</text>
          ` : `
            <path d="M285 142 Q285 62 95 68" fill="none" stroke="#fb923c" stroke-width="4" class="current-flow-anim"/>
            <path d="M95 134 L274 134" fill="none" stroke="#38bdf8" stroke-width="4.5" class="current-flow-anim"/>
            <polygon points="274,126 288,134 274,142" fill="#38bdf8"/>
            <text x="190" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fdba74">Warm air rises over sea → flows toward land</text>
            <text x="190" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="#7dd3fc">Cool LAND BREEZE blows to Sea →</text>
          `}
        </svg>
      `;
      document.getElementById('breeze-status').innerHTML = isDay
        ? '☀️ <strong>Daytime Sea Breeze:</strong> Land heats up faster than water → hot light air rises over land → cool air from the sea rushes in!'
        : '🌙 <strong>Nighttime Land Breeze:</strong> Land cools down faster than water → warm air over the sea rises → cool air from the land blows toward the sea!';
      if (fromUser && completeLabFn) completeLabFn('ht-breeze', 15, 'Explored Sea & Land Breeze Lab!');
    };
    container.querySelectorAll('[data-breeze]').forEach(btn => {
      btn.onclick = () => {
        container.querySelectorAll('[data-breeze]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        breezeMode = btn.dataset.breeze;
        updateBreeze(true);
      };
    });
    updateBreeze(false);

    // LAB 3: THERMOS FLASK X-RAY
    let layer = 'vacuum';
    const LAYER_INFO = {
      cork: { title: 'Cork / Plastic Stopper', msg: '🪵 <strong>Blocks CONDUCTION!</strong> Plastic and cork are poor conductors (insulators), stopping heat from escaping through the mouth of the flask.' },
      vacuum: { title: 'Double-Wall Vacuum Gap', msg: '🫧 <strong>Blocks CONDUCTION & CONVECTION!</strong> Removing air between the double glass walls removes the medium needed for both conduction and convection!' },
      silver: { title: 'Silvered Shiny Glass Walls', msg: '✨ <strong>Blocks RADIATION!</strong> Shiny silvered surfaces are poor radiators and great reflectors, bouncing thermal radiation right back into the liquid!' }
    };
    const updateThermos = (fromUser) => {
      document.getElementById('lbl-layer').textContent = LAYER_INFO[layer].title;
      document.getElementById('thermos-stage').innerHTML = `
        <svg viewBox="0 0 340 210" style="width:100%;max-width:340px;">
          <!-- Outer case -->
          <rect x="106" y="42" width="128" height="148" rx="18" fill="#cbd5e1" stroke="#334155" stroke-width="3"/>
          <!-- Vacuum gap -->
          <rect x="116" y="50" width="108" height="130" rx="12" fill="${layer === 'vacuum' ? '#bae6fd' : '#f1f5f9'}" stroke="${layer === 'vacuum' ? '#0284c7' : '#94a3b8'}" stroke-width="${layer === 'vacuum' ? 3.5 : 2}"/>
          <!-- Silvered glass -->
          <rect x="128" y="58" width="84" height="114" rx="8" fill="#fffbeb" stroke="${layer === 'silver' ? '#f59e0b' : '#94a3b8'}" stroke-width="${layer === 'silver' ? 4 : 2}"/>
          <!-- Hot Liquid -->
          <rect x="134" y="92" width="72" height="74" rx="4" fill="#ef4444" opacity="0.82"/>
          <text x="170" y="134" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">HOT TEA</text>
          <!-- Cork stopper -->
          <rect x="142" y="20" width="56" height="28" rx="6" fill="${layer === 'cork' ? '#ea580c' : '#b45309'}" stroke="${layer === 'cork' ? '#7c2d12' : '#78350f'}" stroke-width="${layer === 'cork' ? 3.5 : 2}"/>
          <text x="170" y="38" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">CORK</text>
          <!-- Callout -->
          <text x="170" y="204" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1e293b">Highlighting: ${LAYER_INFO[layer].title}</text>
        </svg>
      `;
      document.getElementById('thermos-status').innerHTML = LAYER_INFO[layer].msg;
      if (fromUser && completeLabFn) completeLabFn('ht-thermos', 15, 'Inspected Thermos Flask Lab!');
    };
    container.querySelectorAll('[data-layer]').forEach(btn => {
      btn.onclick = () => {
        container.querySelectorAll('[data-layer]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        layer = btn.dataset.layer;
        updateThermos(true);
      };
    });
    updateThermos(false);
  }

  function renderOtherLessonLab(lessonId, container, completeLabFn) {
    cleanup();
    if (lessonId === 'motion-time') {
      container.innerHTML = `
        <section class="lab-card">
          <div class="lab-header">
            <div>
              <h3>🚗 Interactive Speed & Distance-Time Graph Lab</h3>
              <p>Adjust Distance and Time to see the live Distance-Time graph slope change and convert m/s ↔ km/h!</p>
            </div>
            <span class="quiz-xp-badge">Hands-On Lab • +15 XP</span>
          </div>
          <div class="lab-grid">
            <div class="lab-stage light-stage" id="speed-stage"></div>
            <div class="lab-controls">
              <div class="control-group">
                <label><span>Distance (D)</span><span id="lbl-d">200 m</span></label>
                <input type="range" id="rng-d" min="40" max="500" step="20" value="200" />
              </div>
              <div class="control-group">
                <label><span>Time (T)</span><span id="lbl-mt">20 s</span></label>
                <input type="range" id="rng-mt" min="4" max="50" step="2" value="20" />
              </div>
              <div class="lab-status success" id="speed-status"></div>
            </div>
          </div>
        </section>

        <!-- LAB 2: ACCELERATION & RETARDATION LAB -->
        <section class="lab-card" style="margin-top:22px;">
          <div class="lab-header">
            <div>
              <h3>🏎️ Lab 2: Acceleration & Braking Lab (a = (v − u) / t)</h3>
              <p>Slide Initial Velocity (u), Final Velocity (v), and Time (t) to see Positive Acceleration, Retardation (−a), and the live v–t graph!</p>
            </div>
            <span class="quiz-xp-badge">Kinematics • +15 XP</span>
          </div>
          <div class="lab-grid">
            <div class="lab-stage light-stage" id="accel-stage"></div>
            <div class="lab-controls">
              <div class="control-group">
                <label><span>Initial Velocity (u)</span><span id="lbl-u">10 m/s</span></label>
                <input type="range" id="rng-u" min="0" max="40" step="5" value="10" />
              </div>
              <div class="control-group">
                <label><span>Final Velocity (v)</span><span id="lbl-v">30 m/s</span></label>
                <input type="range" id="rng-v" min="0" max="40" step="5" value="30" />
              </div>
              <div class="control-group">
                <label><span>Time Taken (t)</span><span id="lbl-at">5 s</span></label>
                <input type="range" id="rng-at" min="2" max="10" step="1" value="5" />
              </div>
              <div class="lab-status success" id="accel-status"></div>
            </div>
          </div>
        </section>
      `;
      const rd = document.getElementById('rng-d');
      const rt = document.getElementById('rng-mt');
      const update = (fromUser) => {
        const d = Number(rd.value), t = Number(rt.value);
        const ms = (d / t).toFixed(2);
        const kmh = ((d / t) * 3.6).toFixed(1);
        document.getElementById('lbl-d').textContent = `${d} m`;
        document.getElementById('lbl-mt').textContent = `${t} s`;

        const gx = 54 + (t / 50) * 260;
        const gy = 172 - (d / 500) * 136;
        const slopeLabel = Number(ms) >= 25 ? 'Very Steep (Fast!)' : Number(ms) >= 10 ? 'Moderate Slope' : 'Gentle Slope (Slow)';

        document.getElementById('speed-stage').innerHTML = `
          <svg viewBox="0 0 360 210" style="width:100%;max-width:370px;">
            <line x1="54" y1="172" x2="332" y2="172" stroke="#334155" stroke-width="2.5"/>
            <line x1="54" y1="172" x2="54" y2="26" stroke="#334155" stroke-width="2.5"/>
            <text x="195" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Time (seconds) →</text>
            <text x="20" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#475569" transform="rotate(-90 20 102)">Distance (m) →</text>
            <line x1="54" y1="${gy}" x2="${gx}" y2="${gy}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
            <line x1="${gx}" y1="172" x2="${gx}" y2="${gy}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
            <line x1="54" y1="172" x2="${gx}" y2="${gy}" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
            <circle cx="${gx}" cy="${gy}" r="6" fill="#0284c7" stroke="#fff" stroke-width="2"/>
            <rect x="190" y="18" width="152" height="44" rx="10" fill="#e0f2fe" stroke="#7dd3fc"/>
            <text x="266" y="37" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">${ms} m/s (${kmh} km/h)</text>
            <text x="266" y="53" text-anchor="middle" font-size="10" font-weight="700" fill="#0284c7">${slopeLabel}</text>
          </svg>
        `;
        document.getElementById('speed-status').innerHTML = `🚀 Speed = ${d} m ÷ ${t} s = <strong>${ms} m/s</strong> (= <strong>${kmh} km/h</strong>)`;
        if (fromUser && completeLabFn) completeLabFn('mt-speed', 15, 'Explored Speed Graph Lab!');
      };
      rd.oninput = () => update(true);
      rt.oninput = () => update(true);
      update(false);

      // ACCELERATION LAB LOGIC
      const ru = document.getElementById('rng-u');
      const rv = document.getElementById('rng-v');
      const rat = document.getElementById('rng-at');
      const updateAccel = (fromUser) => {
        const u = Number(ru.value), v = Number(rv.value), t = Number(rat.value);
        const a = +((v - u) / t).toFixed(2);
        const dist = +(((u + v) / 2) * t).toFixed(1);
        document.getElementById('lbl-u').textContent = `${u} m/s`;
        document.getElementById('lbl-v').textContent = `${v} m/s`;
        document.getElementById('lbl-at').textContent = `${t} s`;

        const y1 = 166 - (u / 40) * 124;
        const y2 = 166 - (v / 40) * 124;
        const x2 = 54 + (t / 10) * 260;
        const col = a > 0 ? '#10b981' : a < 0 ? '#ef4444' : '#0284c7';
        const kind = a > 0 ? 'Positive Acceleration 🚀' : a < 0 ? 'Retardation / Braking 🛑' : 'Uniform Velocity (a = 0) ➡️';

        document.getElementById('accel-stage').innerHTML = `
          <svg viewBox="0 0 360 205" style="width:100%;max-width:370px;">
            <line x1="54" y1="166" x2="330" y2="166" stroke="#334155" stroke-width="2.5"/>
            <line x1="54" y1="166" x2="54" y2="24" stroke="#334155" stroke-width="2.5"/>
            <polygon points="54,166 54,${y1} ${x2},${y2} ${x2},166" fill="${col}" opacity="0.18"/>
            <line x1="54" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>
            <circle cx="54" cy="${y1}" r="5" fill="${col}"/><circle cx="${x2}" cy="${y2}" r="5" fill="${col}"/>
            <text x="195" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Time (s) • Area under v–t = ${dist} m</text>
            <text x="195" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="${col}">a = (${v} − ${u}) ÷ ${t} = ${a} m/s²</text>
          </svg>
        `;
        const st = document.getElementById('accel-status');
        st.className = `lab-status ${a < 0 ? 'danger' : 'success'}`;
        st.innerHTML = `<strong>${kind}</strong><br/>a = <strong>${a} m/s²</strong> • Distance covered (Area under graph) = <strong>${dist} m</strong>`;
        if (fromUser && completeLabFn) completeLabFn('mt-accel', 15, 'Mastered Acceleration & v–t Graph Lab!');
      };
      ru.oninput = () => updateAccel(true);
      rv.oninput = () => updateAccel(true);
      rat.oninput = () => updateAccel(true);
      updateAccel(false);
    } else {
      container.innerHTML = `
        <section class="lab-card">
          <div class="lab-header">
            <div>
              <h3>📏 Interactive Ruler & Unit Converter Lab</h3>
              <p>Slide the object’s length to see live ruler alignment, broken-ruler math, and mm / cm / m / km conversions!</p>
            </div>
            <span class="quiz-xp-badge">Hands-On Lab • +15 XP</span>
          </div>
          <div class="lab-grid">
            <div class="lab-stage light-stage" id="meas-stage"></div>
            <div class="lab-controls">
              <div class="control-group">
                <label><span>Pencil Length (cm)</span><span id="lbl-cm">8.5 cm</span></label>
                <input type="range" id="rng-cm" min="1" max="12" step="0.5" value="8.5" />
              </div>
              <div class="control-group">
                <label><span>Start Mark on Ruler</span><span id="lbl-start">0.0 cm (Normal)</span></label>
                <div class="control-pills">
                  <button class="ctrl-pill active" data-start="0">Normal (0 cm)</button>
                  <button class="ctrl-pill" data-start="2">Broken Ruler (2 cm)</button>
                </div>
              </div>
              <div class="lab-status success" id="meas-status"></div>
            </div>
          </div>
        </section>

        <!-- LAB 2: VECTOR RESULTANT TUG-OF-WAR LAB -->
        <section class="lab-card" style="margin-top:22px;">
          <div class="lab-header">
            <div>
              <h3>🧭 Lab 2: Vector Resultant Tug-of-War Lab</h3>
              <p>Slide East and West forces (N) to see how opposite vectors subtract — and cancel to ZERO when equal!</p>
            </div>
            <span class="quiz-xp-badge">Scalars & Vectors • +15 XP</span>
          </div>
          <div class="lab-grid">
            <div class="lab-stage light-stage" id="vec-stage"></div>
            <div class="lab-controls">
              <div class="control-group">
                <label><span>Force East (→)</span><span id="lbl-fe">25 N</span></label>
                <input type="range" id="rng-fe" min="0" max="50" step="5" value="25" />
              </div>
              <div class="control-group">
                <label><span>Force West (←)</span><span id="lbl-fw">10 N</span></label>
                <input type="range" id="rng-fw" min="0" max="50" step="5" value="10" />
              </div>
              <div class="lab-status success" id="vec-status"></div>
            </div>
          </div>
        </section>
      `;
      const rc = document.getElementById('rng-cm');
      let startMark = 0;
      const update = (fromUser) => {
        const cm = Number(rc.value);
        const endMark = +(startMark + cm).toFixed(1);
        document.getElementById('lbl-cm').textContent = `${cm} cm`;
        document.getElementById('lbl-start').textContent = startMark === 0 ? '0.0 cm (Normal)' : '2.0 cm (Broken End)';

        const scaleX = 22;
        const x1 = 24 + startMark * scaleX;
        const x2 = 24 + endMark * scaleX;
        let ticks = '';
        for (let i = 0; i <= 14; i++) {
          const tx = 24 + i * scaleX;
          ticks += `<line x1="${tx}" y1="114" x2="${tx}" y2="136" stroke="#78350f" stroke-width="2"/>`;
          ticks += `<text x="${tx}" y="152" text-anchor="middle" font-size="9.5" font-weight="800" fill="#78350f">${i}</text>`;
        }

        document.getElementById('meas-stage').innerHTML = `
          <svg viewBox="0 0 360 190" style="width:100%;max-width:370px;">
            <!-- Eye vertically above -->
            <text x="${x2}" y="30" text-anchor="middle" font-size="18">👁️</text>
            <line x1="${x2}" y1="36" x2="${x2}" y2="114" stroke="#10b981" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="${Math.min(285, Math.max(80, x2))}" y="54" text-anchor="middle" font-size="9.5" font-weight="800" fill="#047857">Eye vertically above!</text>
            <!-- Pencil -->
            <rect x="${x1}" y="76" width="${Math.max(12, x2 - x1 - 12)}" height="22" rx="3" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2"/>
            <polygon points="${x2 - 12},76 ${x2},87 ${x2 - 12},98" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
            <!-- Ruler -->
            <rect x="14" y="114" width="332" height="48" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
            ${ticks}
            <text x="180" y="180" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">
              Length = ${endMark} cm − ${startMark} cm = ${cm} cm
            </text>
          </svg>
        `;
        document.getElementById('meas-status').innerHTML = `
          📐 <strong>${cm} cm</strong> = <strong>${(cm * 10).toFixed(0)} mm</strong> = <strong>${(cm / 100).toFixed(3)} m</strong> = <strong>${(cm / 100000).toFixed(6)} km</strong>
        `;
        if (fromUser && completeLabFn) completeLabFn('ms-ruler', 15, 'Explored Ruler & Parallax Lab!');
      };
      rc.oninput = () => update(true);
      container.querySelectorAll('[data-start]').forEach(btn => {
        btn.onclick = () => {
          container.querySelectorAll('[data-start]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          startMark = Number(btn.dataset.start);
          update(true);
        };
      });
      update(false);

      // VECTOR TUG-OF-WAR LOGIC
      const rfe = document.getElementById('rng-fe');
      const rfw = document.getElementById('rng-fw');
      const updateVec = (fromUser) => {
        const fe = Number(rfe.value), fw = Number(rfw.value);
        const net = fe - fw;
        const dir = net > 0 ? 'East (→)' : net < 0 ? 'West (←)' : 'Balanced (ZERO!)';
        const mag = Math.abs(net);
        document.getElementById('lbl-fe').textContent = `${fe} N`;
        document.getElementById('lbl-fw').textContent = `${fw} N`;

        const cx = 180;
        const eLen = fe * 2.2;
        const wLen = fw * 2.2;
        document.getElementById('vec-stage').innerHTML = `
          <svg viewBox="0 0 360 190" style="width:100%;max-width:370px;">
            <rect x="156" y="74" width="48" height="42" rx="8" fill="#4f46e5"/>
            <text x="180" y="99" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">BOX</text>
            ${fe > 0 ? `<line x1="204" y1="95" x2="${204 + eLen}" y2="95" stroke="#10b981" stroke-width="5"/><polygon points="${204 + eLen},87 ${216 + eLen},95 ${204 + eLen},103" fill="#10b981"/><text x="${204 + eLen / 2}" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#047857">${fe} N East</text>` : ''}
            ${fw > 0 ? `<line x1="156" y1="95" x2="${156 - wLen}" y2="95" stroke="#ef4444" stroke-width="5"/><polygon points="${156 - wLen},87 ${144 - wLen},95 ${156 - wLen},103" fill="#ef4444"/><text x="${156 - wLen / 2}" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">${fw} N West</text>` : ''}
            <text x="180" y="162" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e293b">
              Resultant = ${mag} N ${dir}
            </text>
          </svg>
        `;
        document.getElementById('vec-status').innerHTML =
          mag === 0
            ? '⚖️ <strong>Zero Resultant!</strong> Equal forces in opposite directions cancel out completely!'
            : `🧭 <strong>Net Force:</strong> ${mag} N towards <strong>${dir}</strong> (Opposite vectors subtract: |${fe} − ${fw}| = ${mag} N)!`;
        if (fromUser && completeLabFn) completeLabFn('ms-vectors', 15, 'Mastered Vector Resultant Lab!');
      };
      rfe.oninput = () => updateVec(true);
      rfw.oninput = () => updateVec(true);
      updateVec(false);
    }
  }

  function renderLightLabs(container, completeLabFn) {
    cleanup();
    container.innerHTML = `
      <div class="labs-stack">
        <!-- LAB 1: LAWS OF REFLECTION LASER LAB -->
        <section class="lab-card">
          <div class="lab-header">
            <div>
              <h3>🔦 Lab 1: Live Laws of Reflection Laser Lab</h3>
              <p>Slide the Angle of Incidence (∠i) to watch the laser bounce off the plane mirror at the exact same Angle of Reflection (∠r = ∠i)!</p>
            </div>
            <span class="quiz-xp-badge">Hands-On Lab • +15 XP</span>
          </div>
          <div class="lab-grid">
            <div class="lab-stage" id="refl-stage"></div>
            <div class="lab-controls">
              <div class="control-group">
                <label><span>Angle of Incidence (∠i)</span><span id="lbl-ang-i">40°</span></label>
                <input type="range" id="rng-ang-i" min="0" max="75" step="5" value="40" />
              </div>
              <div class="control-pills">
                <button class="ctrl-pill" data-ang="0">0° (Perpendicular)</button>
                <button class="ctrl-pill" data-ang="45">45° (Periscope)</button>
                <button class="ctrl-pill" data-ang="50">50° (Textbook Q6)</button>
              </div>
              <div class="lab-status success" id="refl-status"></div>
            </div>
          </div>
        </section>

        <!-- LAB 2: TWO INCLINED MIRRORS LAB -->
        <section class="lab-card">
          <div class="lab-header">
            <div>
              <h3>🪞 Lab 2: Inclined Mirrors & Kaleidoscope Lab (N = 360°/θ − 1)</h3>
              <p>Pick the angle θ between two plane mirrors to see how many multiple images appear!</p>
            </div>
            <span class="quiz-xp-badge">Multiple Images • +15 XP</span>
          </div>
          <div class="lab-grid">
            <div class="lab-stage light-stage" id="inclined-stage"></div>
            <div class="lab-controls">
              <div class="control-group">
                <label><span>Angle Between Mirrors (θ)</span><span id="lbl-theta">60°</span></label>
                <div class="control-pills">
                  <button class="ctrl-pill" data-theta="180">180°</button>
                  <button class="ctrl-pill" data-theta="120">120°</button>
                  <button class="ctrl-pill" data-theta="90">90°</button>
                  <button class="ctrl-pill active" data-theta="60">60° (Kaleidoscope)</button>
                  <button class="ctrl-pill" data-theta="45">45°</button>
                  <button class="ctrl-pill" data-theta="40">40°</button>
                  <button class="ctrl-pill" data-theta="30">30°</button>
                </div>
              </div>
              <div class="lab-status success" id="inclined-status"></div>
            </div>
          </div>
        </section>

        <!-- LAB 3: CONCAVE & CONVEX MIRROR EXPLORER -->
        <section class="lab-card">
          <div class="lab-header">
            <div>
              <h3>🔭 Lab 3: Concave & Convex Mirror Image Explorer</h3>
              <p>Switch mirror types and move the object to see where the image forms and whether it is Real/Virtual, Erect/Inverted, or Enlarged/Diminished!</p>
            </div>
            <span class="quiz-xp-badge">Spherical Mirrors • +15 XP</span>
          </div>
          <div class="lab-grid">
            <div class="lab-stage light-stage" id="mirror-stage"></div>
            <div class="lab-controls">
              <div class="control-group">
                <label><span>1. Mirror Type</span><span id="lbl-mtype">Concave Mirror</span></label>
                <div class="control-pills">
                  <button class="ctrl-pill active" data-mtype="concave">Concave (Inward)</button>
                  <button class="ctrl-pill" data-mtype="convex">Convex (Outward)</button>
                </div>
              </div>
              <div class="control-group" id="concave-pos-group">
                <label><span>2. Object Position</span><span id="lbl-mpos">Beyond C</span></label>
                <div class="control-pills">
                  <button class="ctrl-pill" data-mpos="inf">At Infinity</button>
                  <button class="ctrl-pill active" data-mpos="beyondC">Beyond C</button>
                  <button class="ctrl-pill" data-mpos="atC">At C</button>
                  <button class="ctrl-pill" data-mpos="betweenCF">Between C & F</button>
                  <button class="ctrl-pill" data-mpos="atF">At F</button>
                  <button class="ctrl-pill" data-mpos="betweenPF">Between P & F</button>
                </div>
              </div>
              <div class="lab-status success" id="mirror-status"></div>
            </div>
          </div>
        </section>
      </div>
    `;

    // ---- LAB 1 LOGIC: REFLECTION ----
    const rngAng = document.getElementById('rng-ang-i');
    const updateRefl = (fromUser) => {
      const deg = Number(rngAng.value);
      const rad = (deg * Math.PI) / 180;
      const len = 135;
      const cx = 190, cy = 165;
      const ix = (cx - Math.sin(rad) * len).toFixed(1);
      const iy = (cy - Math.cos(rad) * len).toFixed(1);
      const rx = (cx + Math.sin(rad) * len).toFixed(1);
      const ry = (cy - Math.cos(rad) * len).toFixed(1);
      const glance = 90 - deg;

      document.getElementById('lbl-ang-i').textContent = `${deg}°`;
      document.getElementById('refl-stage').innerHTML = `
        <svg viewBox="0 0 380 210" style="width:100%;max-width:390px;">
          <!-- Mirror -->
          <line x1="30" y1="${cy}" x2="350" y2="${cy}" stroke="#38bdf8" stroke-width="5"/>
          <rect x="30" y="${cy + 2}" width="320" height="12" fill="#334155" opacity="0.7"/>
          <!-- Normal -->
          <line x1="${cx}" y1="22" x2="${cx}" y2="${cy}" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>
          <text x="${cx}" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#cbd5e1">Normal (N)</text>
          <!-- Incident & Reflected Rays -->
          <line x1="${ix}" y1="${iy}" x2="${cx}" y2="${cy}" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
          <line x1="${cx}" y1="${cy}" x2="${rx}" y2="${ry}" stroke="#34d399" stroke-width="4" stroke-linecap="round"/>
          <circle cx="${cx}" cy="${cy}" r="5" fill="#f87171"/>
          <text x="86" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="#facc15">∠i = ${deg}°</text>
          <text x="294" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="#34d399">∠r = ${deg}°</text>
          <text x="${cx}" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="#e2e8f0">
            Angle between Incident & Reflected = ${deg * 2}° • Glance Angle = ${glance}°
          </text>
        </svg>
      `;
      document.getElementById('refl-status').innerHTML =
        deg === 0
          ? '🎯 <strong>Perpendicular Incidence (∠i = 0°)!</strong> The ray hits along the normal and bounces straight back along the exact same path (∠r = 0°)!'
          : `✨ <strong>Law 1 Verified:</strong> ∠i = <strong>${deg}°</strong> = ∠r. Angle between incident & reflected rays = <strong>${deg * 2}°</strong>!`;
      if (fromUser && completeLabFn) completeLabFn('lt-reflection', 15, 'Mastered Laws of Reflection Lab!');
    };
    rngAng.oninput = () => updateRefl(true);
    container.querySelectorAll('[data-ang]').forEach(btn => {
      btn.onclick = () => {
        rngAng.value = btn.dataset.ang;
        updateRefl(true);
      };
    });
    updateRefl(false);

    // ---- LAB 2 LOGIC: INCLINED MIRRORS ----
    let theta = 60;
    const updateInclined = (fromUser) => {
      const n = Math.round(360 / theta - 1);
      document.getElementById('lbl-theta').textContent = `${theta}°`;

      const cx = 180, cy = 110, r = 74;
      const rad = (theta * Math.PI) / 180;
      const m2x = (cx + Math.cos(rad) * 86).toFixed(1);
      const m2y = (cy - Math.sin(rad) * 86).toFixed(1);

      let dots = '';
      const totalSlots = n + 1;
      for (let k = 0; k < totalSlots; k++) {
        const ang = ((k + 0.5) * (2 * Math.PI)) / totalSlots;
        const dx = (cx + Math.cos(ang) * 52).toFixed(1);
        const dy = (cy - Math.sin(ang) * 52).toFixed(1);
        const isObj = k === 0;
        dots += `<circle cx="${dx}" cy="${dy}" r="${isObj ? 9 : 7}" fill="${isObj ? '#ef4444' : '#38bdf8'}" stroke="${isObj ? '#991b1b' : '#0284c7'}" stroke-width="2"/>`;
        if (isObj) dots += `<text x="${dx}" y="${Number(dy) + 3}" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">O</text>`;
      }

      document.getElementById('inclined-stage').innerHTML = `
        <svg viewBox="0 0 360 220" style="width:100%;max-width:370px;">
          <circle cx="${cx}" cy="${cy}" r="52" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>
          <!-- Mirror 1 & Mirror 2 -->
          <line x1="${cx}" y1="${cy}" x2="${cx + 86}" y2="${cy}" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
          <line x1="${cx}" y1="${cy}" x2="${m2x}" y2="${m2y}" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
          ${dots}
          <circle cx="${cx}" cy="${cy}" r="4.5" fill="#f59e0b"/>
          <text x="180" y="206" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">
            🔴 1 Object + 🔵 ${n} Virtual Image${n === 1 ? '' : 's'} (θ = ${theta}°)
          </text>
        </svg>
      `;
      document.getElementById('inclined-status').innerHTML = `🪞 N = (360° ÷ ${theta}°) − 1 = <strong>${n} image${n === 1 ? '' : 's'}</strong>! ${theta === 60 ? '(Same angle used inside a Kaleidoscope!)' : ''}`;
      if (fromUser && completeLabFn) completeLabFn('lt-inclined', 15, 'Explored Inclined Mirrors Lab!');
    };
    container.querySelectorAll('[data-theta]').forEach(btn => {
      btn.onclick = () => {
        container.querySelectorAll('[data-theta]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        theta = Number(btn.dataset.theta);
        updateInclined(true);
      };
    });
    updateInclined(false);

    // ---- LAB 3 LOGIC: SPHERICAL MIRRORS ----
    let mType = 'concave';
    let mPos = 'beyondC';
    const CONCAVE_CASES = {
      inf: { label: 'At Infinity', imgPos: 'At Focus (F)', nature: 'Real, Inverted & Point-Sized', use: 'Solar Cooker focusing sunlight!', objX: 36, imgX: 162, imgH: 4, virtual: false },
      beyondC: { label: 'Beyond C', imgPos: 'Between F and C', nature: 'Real, Inverted & Diminished', use: 'Floodlights / reflecting telescopes', objX: 54, imgX: 132, imgH: -24, virtual: false },
      atC: { label: 'At C', imgPos: 'At C', nature: 'Real, Inverted & Same Size', use: 'Exact 1:1 real image demo!', objX: 100, imgX: 100, imgH: -38, virtual: false },
      betweenCF: { label: 'Between C & F', imgPos: 'Beyond C', nature: 'Real, Inverted & Enlarged', use: 'Projectors & spotlight reflectors', objX: 132, imgX: 52, imgH: -54, virtual: false },
      atF: { label: 'At F', imgPos: 'At Infinity', nature: 'Real, Inverted & Highly Magnified', use: 'Car Headlights & Torches (parallel beam)!', objX: 162, imgX: 28, imgH: -64, virtual: false },
      betweenPF: { label: 'Between P & F', imgPos: 'Behind the Mirror', nature: 'Virtual, Erect & Enlarged!', use: 'Dentist, Shaving & Makeup Mirrors!', objX: 192, imgX: 286, imgH: 56, virtual: true }
    };

    const updateMirror = (fromUser) => {
      const isConcave = mType === 'concave';
      document.getElementById('lbl-mtype').textContent = isConcave ? 'Concave Mirror (Converging)' : 'Convex Mirror (Diverging)';
      document.getElementById('concave-pos-group').style.display = isConcave ? 'block' : 'none';

      if (isConcave) {
        const c = CONCAVE_CASES[mPos];
        document.getElementById('lbl-mpos').textContent = c.label;
        const axisY = 112;
        document.getElementById('mirror-stage').innerHTML = `
          <svg viewBox="0 0 360 215" style="width:100%;max-width:370px;">
            <line x1="16" y1="${axisY}" x2="344" y2="${axisY}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 3"/>
            <path d="M214 34 Q242 ${axisY} 214 190" fill="none" stroke="#1e40af" stroke-width="5"/>
            <circle cx="100" cy="${axisY}" r="4" fill="#1e40af"/><text x="100" y="${axisY + 16}" text-anchor="middle" font-size="11" font-weight="800" fill="#1e40af">C</text>
            <circle cx="162" cy="${axisY}" r="4" fill="#ef4444"/><text x="162" y="${axisY + 16}" text-anchor="middle" font-size="11" font-weight="800" fill="#ef4444">F</text>
            <circle cx="228" cy="${axisY}" r="4" fill="#1e40af"/><text x="239" y="${axisY + 16}" font-size="11" font-weight="800" fill="#1e40af">P</text>
            <!-- Object -->
            <line x1="${c.objX}" y1="${axisY}" x2="${c.objX}" y2="${axisY - 38}" stroke="#4f46e5" stroke-width="4"/>
            <polygon points="${c.objX},${axisY - 46} ${c.objX - 5},${axisY - 34} ${c.objX + 5},${axisY - 34}" fill="#4f46e5"/>
            <text x="${c.objX}" y="${axisY - 52}" text-anchor="middle" font-size="10" font-weight="800" fill="#4f46e5">Object</text>
            <!-- Image -->
            <line x1="${c.imgX}" y1="${axisY}" x2="${c.imgX}" y2="${axisY - c.imgH}" stroke="${c.virtual ? '#0ea5e9' : '#f59e0b'}" stroke-width="4" ${c.virtual ? 'stroke-dasharray="5 3"' : ''}/>
            <text x="${c.imgX}" y="${c.imgH > 0 ? axisY - c.imgH - 8 : axisY - c.imgH + 14}" text-anchor="middle" font-size="10" font-weight="800" fill="${c.virtual ? '#0284c7' : '#d97706'}">
              ${c.virtual ? 'Virtual Image' : 'Real Image'}
            </text>
          </svg>
        `;
        document.getElementById('mirror-status').innerHTML = `
          <strong>Image Position:</strong> ${c.imgPos} • <strong>Nature:</strong> ${c.nature}<br/>
          <strong>Real-life Use:</strong> ${c.use}
        `;
      } else {
        const axisY = 112;
        document.getElementById('mirror-stage').innerHTML = `
          <svg viewBox="0 0 360 215" style="width:100%;max-width:370px;">
            <line x1="16" y1="${axisY}" x2="344" y2="${axisY}" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 3"/>
            <path d="M196 34 Q168 ${axisY} 196 190" fill="none" stroke="#c2410c" stroke-width="5"/>
            <circle cx="182" cy="${axisY}" r="4" fill="#c2410c"/><text x="170" y="${axisY + 16}" font-size="11" font-weight="800" fill="#c2410c">P</text>
            <circle cx="256" cy="${axisY}" r="4" fill="#ef4444"/><text x="256" y="${axisY + 16}" text-anchor="middle" font-size="11" font-weight="800" fill="#ef4444">F</text>
            <circle cx="322" cy="${axisY}" r="4" fill="#c2410c"/><text x="322" y="${axisY + 16}" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">C</text>
            <!-- Object -->
            <line x1="78" y1="${axisY}" x2="78" y2="${axisY - 46}" stroke="#4f46e5" stroke-width="4"/>
            <polygon points="78,${axisY - 54} 73,${axisY - 42} 83,${axisY - 42}" fill="#4f46e5"/>
            <text x="78" y="${axisY - 60}" text-anchor="middle" font-size="10" font-weight="800" fill="#4f46e5">Object</text>
            <!-- Diminished Virtual Image behind mirror -->
            <line x1="224" y1="${axisY}" x2="224" y2="${axisY - 22}" stroke="#0ea5e9" stroke-width="3.5" stroke-dasharray="4 3"/>
            <text x="224" y="${axisY - 28}" text-anchor="middle" font-size="10" font-weight="800" fill="#0284c7">Virtual Image</text>
          </svg>
        `;
        document.getElementById('mirror-status').innerHTML = `
          <strong>Always the Same!</strong> Behind the mirror (between P & F) • <strong>Virtual, Erect & Diminished</strong>.<br/>
          <strong>Real-life Use:</strong> Car rear-view / side-view mirrors (wide field of view) & street lamp reflectors!
        `;
      }
      if (fromUser && completeLabFn) completeLabFn('lt-spherical', 15, 'Explored Spherical Mirror Lab!');
    };

    container.querySelectorAll('[data-mtype]').forEach(btn => {
      btn.onclick = () => {
        container.querySelectorAll('[data-mtype]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        mType = btn.dataset.mtype;
        updateMirror(true);
      };
    });
    container.querySelectorAll('[data-mpos]').forEach(btn => {
      btn.onclick = () => {
        container.querySelectorAll('[data-mpos]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        mPos = btn.dataset.mpos;
        updateMirror(true);
      };
    });
    updateMirror(false);
  }

  return {
    renderElectricCurrentLabs,
    renderHeatLabs,
    renderLightLabs,
    renderOtherLessonLab,
    cleanup
  };
})();
