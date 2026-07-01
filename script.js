/* ============================================================
   MexMatch — Lógica del juego
   Mundiales México 70 y México 86
   ============================================================ */

'use strict';

/* ════════════════════════════════════════════════════════════
   DATOS — PAREJAS DEL JUEGO
════════════════════════════════════════════════════════════ */

/**
 * Cada pareja tiene dos tarjetas (a y b).
 * level: 'easy' | 'normal' | 'hard'
 *   easy   → las 4 primeras
 *   normal → las 8 primeras
 *   hard   → las 12 primeras
 *
 * type (visual):
 *   'stamp'      → Estampilla postal (fondo crema, borde punteado)
 *   'ticket'     → Boleto de estadio (borde izquierdo grueso, líneas)
 *   'credential' → Acreditación FIFA (fondo oscuro, franja tricolor)
 *   'postcard'   → Postal turística (borde blanco, divisor dashed)
 *   'badge'      → Parche / souvenir (forma octagonal recortada)
 *
 * colorTheme: define los colores del frente de la tarjeta
 *   'terra' | 'coral' | 'maiz' | 'verde' | 'turq' | 'arena' | 'marron'
 */
const ALL_PAIRS = [
  /* ─────── FÁCIL (primeras 6) ─────── */
  {
    id: 1, level: 'easy',
    a: {
      label: 'Mundial 1970',
      sublabel: 'Copa del Mundo FIFA',
      category: 'Mundial',
      type: 'ticket',
      icon: '🏆',
      image: 'Mex70.jpg',
      vertical: true,
      colorTheme: 'terra'
    },
    b: {
      label: 'Balón Telstar',
      sublabel: 'Balón oficial',
      category: 'Balón',
      type: 'badge',
      icon: '⚽',
      image: 'Telstar.jpg',
      colorTheme: 'maiz'
    }
  },
  {
    id: 2, level: 'easy',
    a: {
      label: 'Mundial 1986',
      sublabel: 'Copa del Mundo FIFA',
      category: 'Mundial',
      type: 'ticket',
      icon: '🏆',
      image: 'Mex86.jpg',
      vertical: true,
      colorTheme: 'coral'
    },
    b: {
      label: 'Balón Azteca',
      sublabel: 'Balón oficial',
      category: 'Balón',
      type: 'badge',
      icon: '⚽',
      image: 'BalonAzteca.jpg',
      colorTheme: 'turq'
    }
  },
  {
    id: 3, level: 'easy',
    a: {
      label: 'Estadio Azteca',
      sublabel: 'Sede histórica',
      category: 'Estadio',
      type: 'credential',
      icon: '🏟️',
      image: 'EstadioAzteca.jpg',
      horizontal: true,
      colorTheme: 'verde'
    },
    b: {
      label: 'Ciudad de México',
      sublabel: 'Capital de México',
      category: 'Ciudad',
      type: 'postcard',
      icon: '🌆',
      image: 'CiudadMexico.jpg',
      horizontal: true,
      colorTheme: 'turq'
    }
  },
  {
    id: 4, level: 'easy',
    a: {
      label: 'Pelé',
      sublabel: 'Jugador • Brasil',
      category: 'Jugador',
      type: 'stamp',
      icon: '⚽',
      image: 'Pele.jpg',
      colorTheme: 'arena'
    },
    b: {
      label: '"O Rei"',
      sublabel: 'Su apodo legendario',
      category: 'Apodo',
      type: 'postcard',
      icon: '👑',
      colorTheme: 'maiz'
    }
  },

  /* ─────── NORMAL (+4 más) ─────── */
  {
    id: 5, level: 'normal',
    a: {
      label: 'Diego Maradona',
      sublabel: 'Jugador • Argentina',
      category: 'Jugador',
      type: 'stamp',
      icon: '⚽',
      image: 'DiegoMaradona.jpg',
      colorTheme: 'coral'
    },
    b: {
      label: '"La Mano de Dios"',
      sublabel: 'Momento histórico 1986',
      category: 'Apodo',
      type: 'credential',
      icon: '✋',
      colorTheme: 'marron'
    }
  },
  {
    id: 6, level: 'normal',
    a: {
      label: 'Lionel Messi',
      sublabel: 'Jugador • Argentina',
      category: 'Jugador',
      type: 'badge',
      icon: '⚽',
      image: 'Messi.jpg',
      colorTheme: 'arena'
    },
    b: {
      label: '"La Pulga"',
      sublabel: 'Campeón del Mundo 2022',
      category: 'Apodo',
      type: 'stamp',
      icon: '🐐',
      colorTheme: 'terra'
    }
  },
  {
    id: 7, level: 'normal',
    a: {
      label: 'Cristiano Ronaldo',
      sublabel: 'Jugador • Portugal',
      category: 'Jugador',
      type: 'badge',
      icon: '⚽',
      image: 'Cristiano Ronaldo.jpg',
      colorTheme: 'verde'
    },
    b: {
      label: '"El Bicho"',
      sublabel: 'Máximo goleador',
      category: 'Apodo',
      type: 'stamp',
      icon: '🐐',
      colorTheme: 'coral'
    }
  },
  {
    id: 8, level: 'normal',
    a: {
      label: 'Ronaldo',
      sublabel: 'Jugador • Brasil',
      category: 'Jugador',
      type: 'stamp',
      icon: '⚽',
      image: 'Ronaldo.jpg',
      colorTheme: 'verde'
    },
    b: {
      label: '"El Fenómeno"',
      sublabel: 'Su apodo legendario',
      category: 'Apodo',
      type: 'postcard',
      icon: '💥',
      colorTheme: 'turq'
    }
  },

  /* ─────── EXPERTO (+4 más) ─────── */
  {
    id: 9, level: 'hard',
    a: {
      label: 'Zinedine Zidane',
      sublabel: 'Jugador • Francia',
      category: 'Jugador',
      type: 'stamp',
      icon: '⚽',
      image: 'Zidane.jpg',
      colorTheme: 'turq'
    },
    b: {
      label: 'Francia',
      sublabel: 'Su selección nacional',
      category: 'País',
      type: 'postcard',
      icon: '🇫🇷',
      colorTheme: 'coral'
    }
  },
  {
    id: 10, level: 'hard',
    a: {
      label: 'Hugo Sánchez',
      sublabel: 'Jugador • México',
      category: 'Jugador',
      type: 'stamp',
      icon: '⚽',
      image: 'HugoSanchez.jpg',
      colorTheme: 'verde'
    },
    b: {
      label: '"Pentapichichi"',
      sublabel: 'Su apodo legendario',
      category: 'Apodo',
      type: 'badge',
      icon: '5️⃣',
      colorTheme: 'maiz'
    }
  },
  {
    id: 11, level: 'hard',
    a: {
      label: 'Neymar Jr.',
      sublabel: 'Jugador • Brasil',
      category: 'Jugador',
      type: 'stamp',
      icon: '⚽',
      image: 'Neymar.jpg',
      colorTheme: 'terra'
    },
    b: {
      label: '"El Principe"',
      sublabel: 'Su apodo característico',
      category: 'Apodo',
      type: 'postcard',
      icon: '🤴',
      colorTheme: 'verde'
    }
  },
  {
    id: 12, level: 'hard',
    a: {
      label: 'Kylian Mbappé',
      sublabel: 'Jugador • Francia',
      category: 'Jugador',
      type: 'credential',
      icon: '⚽',
      image: 'mbappe-.jpg',
      colorTheme: 'coral'
    },
    b: {
      label: 'La Tortuga',
      sublabel: 'Su apodo característico',
      category: 'Apodo',
      type: 'postcard',
      icon: '🐢',
      colorTheme: 'terra'
    }
  },
  /* ─────── 2026 (Expansión) ─────── */
  {
    id: 13, level: 'hard',
    a: {
      label: 'Trionda',
      sublabel: 'Balón oficial 2026',
      category: 'Balón',
      type: 'badge',
      icon: '⚽',
      image: 'Trionda.jpg',
      colorTheme: 'turq'
    },
    b: {
      label: 'Mundial 2026',
      sublabel: 'Copa Norteamérica',
      category: 'Mundial',
      type: 'ticket',
      icon: '🏆',
      image: 'Mundial2026.jpg',
      horizontal: true,
      colorTheme: 'verde'
    }
  },
  {
    id: 14, level: 'hard',
    a: {
      label: 'Guillermo Ochoa',
      sublabel: 'Jugador • México',
      category: 'Jugador',
      type: 'stamp',
      icon: '🧤',
      image: 'Ochoa.jpg',
      colorTheme: 'arena'
    },
    b: {
      label: '6 Mundiales',
      sublabel: 'Récord en 2026',
      category: 'Récord',
      type: 'postcard',
      icon: '🏆',
      colorTheme: 'maiz'
    }
  },
  {
    id: 15, level: 'hard',
    a: {
      label: 'Julián Quiñones',
      sublabel: 'Jugador • México',
      category: 'Jugador',
      type: 'credential',
      icon: '⚽',
      image: 'Quiñones.jpg',
      colorTheme: 'marron'
    },
    b: {
      label: 'Primer Gol en el 2026',
      sublabel: 'Partido Inaugural',
      category: 'Momento',
      type: 'ticket',
      icon: '⚽',
      colorTheme: 'coral'
    }
  },
  {
    id: 16, level: 'hard',
    a: {
      label: 'Mundial 2026',
      sublabel: 'Copa Norteamérica',
      category: 'Mundial',
      type: 'postcard',
      icon: '🏟️',
      image: 'Mundial2026.jpg',
      horizontal: true,
      colorTheme: 'verde'
    },
    b: {
      label: 'México sin recibir goles',
      sublabel: 'Racha en 2026',
      category: 'Racha',
      type: 'stamp',
      icon: '⚽',
      image: 'Record0GolesEnGrupos.jpg',
      horizontal: true,
      colorTheme: 'terra'
    }
  }
];

/* ════════════════════════════════════════════════════════════
   CONFIGURACIÓN DE DIFICULTADES
════════════════════════════════════════════════════════════ */

const DIFFICULTY = {
  easy:   { pairs: 6,  label: 'FÁCIL',   displayLabel: 'Fácil' },
  normal: { pairs: 10, label: 'NORMAL',  displayLabel: 'Normal' },
  hard:   { pairs: 16, label: 'EXPERTO', displayLabel: 'Experto' },
};

/* ════════════════════════════════════════════════════════════
   TEMAS DE COLOR PARA TARJETAS
════════════════════════════════════════════════════════════ */

const COLOR_THEMES = {
  terra:  { bg: '#F2E8D5', text: '#3D2B1F', accent: '#C4521A', tagBg: 'rgba(196,82,26,.1)' },
  coral:  { bg: '#FEF0ED', text: '#3D2B1F', accent: '#E8553E', tagBg: 'rgba(232,85,62,.1)' },
  maiz:   { bg: '#2A1B04', text: '#F5C842', accent: '#F5C842', tagBg: 'rgba(245,200,66,.15)' },
  verde:  { bg: '#004D35', text: '#FAF5EB', accent: '#F5C842', tagBg: 'rgba(245,200,66,.12)' },
  turq:   { bg: '#004F4C', text: '#E0FFFE', accent: '#4ECDC4', tagBg: 'rgba(78,205,196,.15)' },
  arena:  { bg: '#FAF5EB', text: '#3D2B1F', accent: '#C4521A', tagBg: 'rgba(196,82,26,.08)' },
  marron: { bg: '#1A0F06', text: '#F5C842', accent: '#F5C842', tagBg: 'rgba(245,200,66,.12)' },
};

/* ════════════════════════════════════════════════════════════
   ESTADO DEL JUEGO
════════════════════════════════════════════════════════════ */

const state = {
  difficulty: null,
  cards: [],           // array de objetos card con estado
  firstCard: null,     // { el, data }
  matchedPairs: 0,
  totalPairs: 0,
  moves: 0,
  seconds: 0,
  timerInterval: null,
  isLocked: false,     // bloquea clics mientras se verifica
  isComplete: false,
};

/* ════════════════════════════════════════════════════════════
   REFERENCIAS AL DOM
════════════════════════════════════════════════════════════ */

const screens = {
  welcome:      document.getElementById('screen-welcome'),
  instructions: document.getElementById('screen-instructions'),
  game:         document.getElementById('screen-game'),
  victory:      document.getElementById('screen-victory'),
};

const dom = {
  timer:        document.getElementById('timer'),
  pairsCount:   document.getElementById('pairs-count'),
  movesCount:   document.getElementById('moves-count'),
  levelDisplay: document.getElementById('level-display'),
  progressFill: document.getElementById('progress-fill'),
  progressBall: document.getElementById('progress-ball'),
  progressLbl:  document.getElementById('progress-label'),
  gameBoard:    document.getElementById('game-board'),
  confetti:     document.getElementById('confetti-container'),
  finalTime:    document.getElementById('final-time'),
  finalMoves:   document.getElementById('final-moves'),
  finalLevel:   document.getElementById('final-level'),
};

/* ════════════════════════════════════════════════════════════
   NAVEGACIÓN DE PANTALLAS
════════════════════════════════════════════════════════════ */

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('screen--active'));
  const target = screens[name];
  if (target) {
    target.classList.add('screen--active');
    target.scrollTop = 0;
  }
  document.body.setAttribute('data-screen', name);
}

/* ════════════════════════════════════════════════════════════
   PAPEL PICADO
════════════════════════════════════════════════════════════ */

function buildPapelPicado() {
  const container = document.getElementById('papel-picado-container');
  if (!container) return;
  container.innerHTML = '';

  const colors = [
    '#E8553E', '#006847', '#F5C842', '#00A99D',
    '#C4521A', '#FAF5EB', '#F2E8D5', '#006847',
    '#F5C842', '#E8553E'
  ];

  const flagW    = 46;
  const flagH    = 60;
  const strY     = 7;
  const total    = Math.ceil(window.innerWidth / flagW) + 3;
  const viewW    = total * flagW;

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '100%');
  svg.setAttribute('height', '72');
  svg.setAttribute('viewBox', `0 0 ${viewW} 72`);
  svg.setAttribute('preserveAspectRatio', 'xMinYMin meet');
  svg.style.cssText = 'position:absolute;top:0;left:0;width:100%;';

  // Hilo (string)
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line.setAttribute('x1', '0');
  line.setAttribute('y1', String(strY));
  line.setAttribute('x2', String(viewW));
  line.setAttribute('y2', String(strY));
  line.setAttribute('stroke', 'rgba(245,200,66,0.55)');
  line.setAttribute('stroke-width', '1.4');
  svg.appendChild(line);

  // Banderas (triángulos estilo papel picado)
  for (let i = 0; i < total; i++) {
    const color = colors[i % colors.length];
    const cx    = i * flagW + flagW / 2;
    const delay = ((i * 0.18) % 2.4).toFixed(2);
    const dur   = (2.2 + (i % 6) * 0.35).toFixed(2);

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.style.transformOrigin = `${cx}px ${strY}px`;
    g.style.animation = `picadoSway ${dur}s ${delay}s ease-in-out infinite alternate`;

    // Triángulo principal
    const tri = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    tri.setAttribute('points', `${cx - flagW/2 + 4},${strY} ${cx + flagW/2 - 4},${strY} ${cx},${strY + flagH}`);
    tri.setAttribute('fill', color);
    tri.setAttribute('opacity', '0.88');
    g.appendChild(tri);

    // Detalle calado central (círculo pequeño)
    const circ = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circ.setAttribute('cx', String(cx));
    circ.setAttribute('cy', String(strY + flagH * 0.44));
    circ.setAttribute('r', '4.5');
    circ.setAttribute('fill', 'rgba(0,0,0,0.18)');
    g.appendChild(circ);

    // Pequeño rombo en el centro
    const diam = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    const dy = strY + flagH * 0.25;
    diam.setAttribute('points', `${cx},${dy - 4} ${cx + 4},${dy} ${cx},${dy + 4} ${cx - 4},${dy}`);
    diam.setAttribute('fill', 'rgba(255,255,255,0.22)');
    g.appendChild(diam);

    svg.appendChild(g);
  }

  container.appendChild(svg);
}

/* ════════════════════════════════════════════════════════════
   CONSTRUCCIÓN DE TARJETAS
════════════════════════════════════════════════════════════ */

/** Devuelve las parejas correspondientes al nivel */
function getPairsForDifficulty(difficulty) {
  const count = DIFFICULTY[difficulty].pairs;
  // Mezclamos todas las parejas disponibles y tomamos la cantidad necesaria para el nivel
  const shuffledPairs = shuffle([...ALL_PAIRS]);
  return shuffledPairs.slice(0, count);
}

/** Fisher-Yates shuffle */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Genera array plano de tarjetas mezcladas */
function buildCardArray(difficulty) {
  const pairs = getPairsForDifficulty(difficulty);
  const cards = [];

  pairs.forEach(pair => {
    cards.push({ id: `${pair.id}-a`, pairId: pair.id, ...pair.a, isFlipped: false, isMatched: false });
    cards.push({ id: `${pair.id}-b`, pairId: pair.id, ...pair.b, isFlipped: false, isMatched: false });
  });

  return shuffle(cards);
}

/** Genera un ángulo de rotación sutil y aleatorio */
function randomRot() {
  return (Math.random() * 5.6 - 2.8).toFixed(2);
}

/** Crea el elemento DOM de una tarjeta */
function createCardElement(card) {
  const theme = COLOR_THEMES[card.colorTheme] || COLOR_THEMES.arena;
  const rot   = randomRot();

  const wrapper = document.createElement('div');
  wrapper.className = `card-wrapper card-type-${card.type}`;
  wrapper.id = `card-${card.id}`;
  wrapper.dataset.pairId = card.pairId;
  wrapper.dataset.cardId = card.id;
  wrapper.style.setProperty('--card-rot', `${rot}deg`);
  wrapper.style.transform = `rotate(${rot}deg)`;
  wrapper.setAttribute('role', 'button');
  wrapper.setAttribute('tabindex', '0');
  wrapper.setAttribute('aria-label', 'Tarjeta boca abajo — haz clic para voltear');

  wrapper.innerHTML = `
    <div class="card-inner">
      <!-- Reverso -->
      <div class="card-face card-back">
        <div class="card-back-inner">
          <span class="card-back-logo">MEXMATCH</span>
          <span class="card-back-emblem">⚽</span>
          <span class="card-back-years">70 • 86 • 26</span>
        </div>
      </div>
      <!-- Frente -->
      <div class="card-face card-front"
           style="background:${theme.bg};color:${theme.text};">
        <div class="card-content">
          <span class="card-tag" style="color:${theme.accent};border-color:${theme.accent};">${card.category}</span>
          <div class="card-icon-wrap">
            ${card.image ? `<img src="${card.image}" alt="${card.label}" class="card-image ${card.horizontal ? 'card-image--horizontal' : ''} ${card.vertical ? 'card-image--vertical' : ''}">` : `<span class="card-icon" aria-hidden="true">${card.icon}</span>`}
          </div>
          <div class="card-label-group">
            <div class="card-label">${card.label}</div>
            <div class="card-sublabel">${card.sublabel}</div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Click
  wrapper.addEventListener('click', () => handleCardClick(wrapper, card));
  // Teclado
  wrapper.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick(wrapper, card);
    }
  });

  return wrapper;
}

/* ════════════════════════════════════════════════════════════
   LÓGICA DEL JUEGO
════════════════════════════════════════════════════════════ */

function startGame(difficulty) {
  // Limpiar estado
  state.difficulty = difficulty;
  state.cards      = buildCardArray(difficulty);
  state.firstCard  = null;
  state.matchedPairs = 0;
  state.totalPairs   = DIFFICULTY[difficulty].pairs;
  state.moves        = 0;
  state.isLocked     = false;
  state.isComplete   = false;

  stopTimer();
  state.seconds = 0;

  // UI inicial
  dom.timer.textContent        = '00:00';
  dom.pairsCount.textContent   = `0/${state.totalPairs}`;
  dom.movesCount.textContent   = '0';
  dom.levelDisplay.textContent = DIFFICULTY[difficulty].label;
  updateProgress(0);

  // Renderizar tablero
  dom.gameBoard.innerHTML = '';
  const fragment = document.createDocumentFragment();
  state.cards.forEach(card => fragment.appendChild(createCardElement(card)));
  dom.gameBoard.appendChild(fragment);

  showScreen('game');
  startTimer();
}

function handleCardClick(wrapper, card) {
  if (state.isLocked)    return;
  if (card.isFlipped)    return;
  if (card.isMatched)    return;
  if (state.isComplete)  return;

  // Voltear tarjeta
  card.isFlipped = true;
  wrapper.classList.add('is-flipped');
  wrapper.setAttribute('aria-label', `${card.label} — ${card.category}`);

  if (!state.firstCard) {
    // Primera selección
    state.firstCard = { wrapper, card };
  } else {
    // Segunda selección
    state.moves++;
    dom.movesCount.textContent = state.moves;

    const first = state.firstCard;
    state.firstCard = null;

    const isMundial2026 = (c) => c.label === 'Mundial 2026';
    const isCounterpart = (c) => (c.pairId === 13 || c.pairId === 16) && !isMundial2026(c);
    
    const isMatch = (first.card.pairId === card.pairId) || 
                    (isMundial2026(first.card) && isCounterpart(card)) || 
                    (isMundial2026(card) && isCounterpart(first.card));

    if (isMatch) {
      // ✅ Pareja encontrada
      resolveMatch(first.wrapper, wrapper, first.card, card);
    } else {
      // ❌ No es pareja
      resolveWrong(first.wrapper, wrapper, first.card, card);
    }
  }
}

function resolveMatch(wA, wB, cA, cB) {
  cA.isMatched = true;
  cB.isMatched = true;

  wA.classList.add('is-matched');
  wB.classList.add('is-matched');
  wA.setAttribute('aria-label', `${cA.label} — ¡Pareja encontrada!`);
  wB.setAttribute('aria-label', `${cB.label} — ¡Pareja encontrada!`);

  state.matchedPairs++;
  dom.pairsCount.textContent = `${state.matchedPairs}/${state.totalPairs}`;
  updateProgress((state.matchedPairs / state.totalPairs) * 100);

  // Confetti local
  const rectA = wA.getBoundingClientRect();
  const rectB = wB.getBoundingClientRect();
  spawnMatchConfetti(rectA);
  spawnMatchConfetti(rectB);

  if (state.matchedPairs === state.totalPairs) {
    setTimeout(triggerVictory, 900);
  }
}

function resolveWrong(wA, wB, cA, cB) {
  state.isLocked = true;
  wA.classList.add('is-locked', 'is-wrong');
  wB.classList.add('is-locked', 'is-wrong');

  setTimeout(() => {
    // Voltear de regreso
    cA.isFlipped = false;
    cB.isFlipped = false;
    wA.classList.remove('is-flipped', 'is-wrong', 'is-locked');
    wB.classList.remove('is-flipped', 'is-wrong', 'is-locked');
    wA.setAttribute('aria-label', 'Tarjeta boca abajo — haz clic para voltear');
    wB.setAttribute('aria-label', 'Tarjeta boca abajo — haz clic para voltear');
    state.isLocked = false;
  }, 950);
}

/* ════════════════════════════════════════════════════════════
   BARRA DE PROGRESO
════════════════════════════════════════════════════════════ */

function updateProgress(pct) {
  const p = Math.round(pct);
  dom.progressFill.style.width = `${p}%`;
  dom.progressBall.style.setProperty('--prog', `${p}%`);
  dom.progressBall.style.right = `calc(100% - ${p}% - 12px)`;
  if (dom.progressLbl) dom.progressLbl.textContent = `${p}%`;
}

/* ════════════════════════════════════════════════════════════
   TEMPORIZADOR
════════════════════════════════════════════════════════════ */

function startTimer() {
  state.timerInterval = setInterval(() => {
    state.seconds++;
    dom.timer.textContent = formatTime(state.seconds);
    // Pulso sutil en el timer
    dom.timer.classList.remove('timer--tick');
    void dom.timer.offsetWidth; // forzar reflow
    dom.timer.classList.add('timer--tick');
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

/* ════════════════════════════════════════════════════════════
   CONFETTI — MATCH LOCAL
════════════════════════════════════════════════════════════ */

const CONFETTI_COLORS = [
  '#E8553E',  // coral
  '#006847',  // verde México
  '#F5C842',  // maíz
  '#00A99D',  // turquesa
  '#C4521A',  // terracota
  '#FAF5EB',  // hueso
  '#F2E8D5',  // arena
];

function spawnMatchConfetti(rect) {
  const count = 22;
  for (let i = 0; i < count; i++) {
    const piece   = document.createElement('div');
    piece.className = 'confetti-piece';

    const color    = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    const isCircle = Math.random() > .55;
    const size     = 5 + Math.random() * 7;
    const duration = .7 + Math.random() * .75;
    const delay    = Math.random() * .28;
    const startX   = rect.left + rect.width * (.15 + Math.random() * .7);
    const startY   = rect.top + rect.height * .35;

    piece.style.cssText = `
      left:${startX}px;
      top:${startY}px;
      width:${size}px;
      height:${size}px;
      background:${color};
      border-radius:${isCircle ? '50%' : '2px'};
      animation-duration:${duration}s;
      animation-delay:${delay}s;
    `;

    dom.confetti.appendChild(piece);
    setTimeout(() => piece.remove(), (duration + delay) * 1000 + 150);
  }
}

/* ════════════════════════════════════════════════════════════
   CONFETTI — VICTORIA (Canvas)
════════════════════════════════════════════════════════════ */

function launchVictoryConfetti() {
  const canvas = document.getElementById('victory-canvas');
  const ctx    = canvas.getContext('2d');

  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = Array.from({ length: 180 }, () => ({
    x:        Math.random() * canvas.width,
    y:        -20 - Math.random() * canvas.height * .5,
    w:        4 + Math.random() * 9,
    h:        5 + Math.random() * 8,
    color:    CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    speed:    1.8 + Math.random() * 3.8,
    drift:    (Math.random() - .5) * 1.8,
    rot:      Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - .5) * .08,
    life:     1,
  }));

  let frame;
  let tick = 0;

  function animate() {
    tick++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let alive = false;

    particles.forEach(p => {
      p.y      += p.speed;
      p.x      += p.drift;
      p.rot    += p.rotSpeed;
      p.life    = Math.max(0, 1 - tick / 280);

      if (p.y < canvas.height + 30) alive = true;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.life;
      ctx.fillStyle   = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    if (alive && tick < 350) {
      frame = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      cancelAnimationFrame(frame);
    }
  }

  animate();
}

/* ════════════════════════════════════════════════════════════
   VICTORIA
════════════════════════════════════════════════════════════ */

function triggerVictory() {
  state.isComplete = true;
  stopTimer();

  dom.finalTime.textContent  = formatTime(state.seconds);
  dom.finalMoves.textContent = state.moves;
  dom.finalLevel.textContent = DIFFICULTY[state.difficulty].displayLabel;

  showScreen('victory');
  launchVictoryConfetti();
}

/* ════════════════════════════════════════════════════════════
   UTILIDADES
════════════════════════════════════════════════════════════ */

function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

/* ════════════════════════════════════════════════════════════
   EVENT LISTENERS
════════════════════════════════════════════════════════════ */

/* Botones de dificultad (bienvenida) */
document.querySelectorAll('.diff-btn[data-difficulty]').forEach(btn => {
  btn.addEventListener('click', () => {
    const diff = btn.dataset.difficulty;
    if (DIFFICULTY[diff]) startGame(diff);
  });
});

/* Instrucciones: abrir */
document.getElementById('btn-show-instructions').addEventListener('click', () => {
  showScreen('instructions');
});

/* Instrucciones: cerrar */
document.getElementById('btn-close-instructions').addEventListener('click', () => {
  showScreen('welcome');
});

/* Instrucciones: botón "empezar a jugar" (usa Normal por defecto) */
document.getElementById('btn-go-play').addEventListener('click', () => {
  // Si ya había una dificultad elegida, la usamos; si no, Normal
  const diff = state.difficulty || 'normal';
  startGame(diff);
});

/* Juego: menú (volver a bienvenida) */
document.getElementById('btn-to-menu').addEventListener('click', () => {
  stopTimer();
  showScreen('welcome');
});

/* Juego: reiniciar */
document.getElementById('btn-restart').addEventListener('click', () => {
  if (state.difficulty) startGame(state.difficulty);
});

/* Victoria: jugar de nuevo */
document.getElementById('btn-play-again').addEventListener('click', () => {
  if (state.difficulty) startGame(state.difficulty);
});

/* Victoria: cambiar dificultad */
document.getElementById('btn-change-difficulty').addEventListener('click', () => {
  showScreen('welcome');
});

/* Resize: reconstruir papel picado */
window.addEventListener('resize', debounce(buildPapelPicado, 320));

/* ════════════════════════════════════════════════════════════
   INICIALIZACIÓN
════════════════════════════════════════════════════════════ */

function init() {
  buildPapelPicado();
  showScreen('welcome');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
