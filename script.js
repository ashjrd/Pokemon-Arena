// ==================== 30 CHARACTERS ====================
const allPokemons = [
    // GROUND (10)
    { id: 1, name: "SANDSLASH", category: "ground", type: "ground", hp: 270, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/28.png",
      attacks: { a1: { name: "SAND TOMB", dmg: 38, elem: "ground" }, a2: { name: "EARTHQUAKE", dmg: 48, elem: "ground" }, a3: { name: "ROCK SLIDE", dmg: 42, elem: "rock" } } },
    { id: 2, name: "DUGTRIO", category: "ground", type: "ground", hp: 245, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/51.png",
      attacks: { a1: { name: "DIG", dmg: 40, elem: "ground" }, a2: { name: "EARTHQUAKE", dmg: 48, elem: "ground" }, a3: { name: "SLASH", dmg: 38, elem: "normal" } } },
    { id: 3, name: "GOLEM", category: "ground", type: "ground", hp: 300, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/76.png",
      attacks: { a1: { name: "ROCK SLIDE", dmg: 42, elem: "rock" }, a2: { name: "EARTHQUAKE", dmg: 50, elem: "ground" }, a3: { name: "STONE EDGE", dmg: 48, elem: "rock" } } },
    { id: 4, name: "RHYDON", category: "ground", type: "ground", hp: 310, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/112.png",
      attacks: { a1: { name: "STOMP", dmg: 38, elem: "normal" }, a2: { name: "EARTHQUAKE", dmg: 52, elem: "ground" }, a3: { name: "ROCK BLAST", dmg: 45, elem: "rock" } } },
    { id: 5, name: "NIDOQUEEN", category: "ground", type: "ground", hp: 290, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/31.png",
      attacks: { a1: { name: "EARTH POWER", dmg: 45, elem: "ground" }, a2: { name: "EARTHQUAKE", dmg: 48, elem: "ground" }, a3: { name: "BODY SLAM", dmg: 42, elem: "normal" } } },
    { id: 6, name: "NIDOKING", category: "ground", type: "ground", hp: 295, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/34.png",
      attacks: { a1: { name: "HORN ATTACK", dmg: 38, elem: "normal" }, a2: { name: "EARTHQUAKE", dmg: 50, elem: "ground" }, a3: { name: "MEGAHORN", dmg: 48, elem: "bug" } } },
    { id: 7, name: "MAROWAK", category: "ground", type: "ground", hp: 260, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/105.png",
      attacks: { a1: { name: "BONEMERANG", dmg: 40, elem: "ground" }, a2: { name: "EARTHQUAKE", dmg: 48, elem: "ground" }, a3: { name: "ROCK TOMB", dmg: 42, elem: "rock" } } },
    { id: 8, name: "GLISCOR", category: "ground", type: "ground", hp: 275, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/472.png",
      attacks: { a1: { name: "SAND ATTACK", dmg: 35, elem: "ground" }, a2: { name: "EARTHQUAKE", dmg: 48, elem: "ground" }, a3: { name: "ROCK SLIDE", dmg: 42, elem: "rock" } } },
    { id: 9, name: "GASTRODON", category: "ground", type: "ground", hp: 285, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/423.png",
      attacks: { a1: { name: "MUD BOMB", dmg: 38, elem: "ground" }, a2: { name: "EARTHQUAKE", dmg: 48, elem: "ground" }, a3: { name: "STONE EDGE", dmg: 45, elem: "rock" } } },
    { id: 10, name: "EXCADRILL", category: "ground", type: "ground", hp: 280, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/530.png",
      attacks: { a1: { name: "DRILL RUN", dmg: 45, elem: "ground" }, a2: { name: "EARTHQUAKE", dmg: 50, elem: "ground" }, a3: { name: "ROCK SLIDE", dmg: 42, elem: "rock" } } },
    // WATER (10)
    { id: 11, name: "BLASTOISE", category: "water", type: "water", hp: 295, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png",
      attacks: { a1: { name: "WATER GUN", dmg: 35, elem: "water" }, a2: { name: "HYDRO PUMP", dmg: 52, elem: "water" }, a3: { name: "AQUA TAIL", dmg: 42, elem: "water" } } },
    { id: 12, name: "GYARADOS", category: "water", type: "water", hp: 300, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/130.png",
      attacks: { a1: { name: "AQUA TAIL", dmg: 45, elem: "water" }, a2: { name: "HYPER BEAM", dmg: 55, elem: "normal" }, a3: { name: "WATERFALL", dmg: 48, elem: "water" } } },
    { id: 13, name: "VAPOREON", category: "water", type: "water", hp: 285, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/134.png",
      attacks: { a1: { name: "WATER GUN", dmg: 38, elem: "water" }, a2: { name: "HYDRO PUMP", dmg: 50, elem: "water" }, a3: { name: "AURORA BEAM", dmg: 45, elem: "ice" } } },
    { id: 14, name: "LAPRAS", category: "water", type: "water", hp: 310, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/131.png",
      attacks: { a1: { name: "WATER GUN", dmg: 38, elem: "water" }, a2: { name: "ICE BEAM", dmg: 48, elem: "ice" }, a3: { name: "HYDRO PUMP", dmg: 52, elem: "water" } } },
    { id: 15, name: "STARMIE", category: "water", type: "water", hp: 260, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/121.png",
      attacks: { a1: { name: "WATER GUN", dmg: 38, elem: "water" }, a2: { name: "PSYCHIC", dmg: 48, elem: "psychic" }, a3: { name: "HYDRO PUMP", dmg: 50, elem: "water" } } },
    { id: 16, name: "SWAMPERT", category: "water", type: "water", hp: 305, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/260.png",
      attacks: { a1: { name: "MUDDY WATER", dmg: 45, elem: "water" }, a2: { name: "EARTHQUAKE", dmg: 50, elem: "ground" }, a3: { name: "WATERFALL", dmg: 48, elem: "water" } } },
    { id: 17, name: "GRENINJA", category: "water", type: "water", hp: 265, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png",
      attacks: { a1: { name: "WATER SHURIKEN", dmg: 42, elem: "water" }, a2: { name: "NIGHT SLASH", dmg: 48, elem: "dark" }, a3: { name: "HYDRO PUMP", dmg: 52, elem: "water" } } },
    { id: 18, name: "KINGDRA", category: "water", type: "water", hp: 275, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/230.png",
      attacks: { a1: { name: "WATER GUN", dmg: 38, elem: "water" }, a2: { name: "DRAGON PULSE", dmg: 50, elem: "dragon" }, a3: { name: "HYDRO PUMP", dmg: 52, elem: "water" } } },
    { id: 19, name: "MILOTIC", category: "water", type: "water", hp: 295, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/350.png",
      attacks: { a1: { name: "WATER PULSE", dmg: 40, elem: "water" }, a2: { name: "HYDRO PUMP", dmg: 52, elem: "water" }, a3: { name: "ICE BEAM", dmg: 48, elem: "ice" } } },
    { id: 20, name: "EMPOLEON", category: "water", type: "water", hp: 290, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/395.png",
      attacks: { a1: { name: "AQUA JET", dmg: 38, elem: "water" }, a2: { name: "STEEL WING", dmg: 45, elem: "steel" }, a3: { name: "HYDRO PUMP", dmg: 52, elem: "water" } } },
    // FIRE (10)
    { id: 21, name: "CHARIZARD", category: "fire", type: "fire", hp: 285, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
      attacks: { a1: { name: "FLAMETHROWER", dmg: 45, elem: "fire" }, a2: { name: "FIRE BLAST", dmg: 55, elem: "fire" }, a3: { name: "WING ATTACK", dmg: 38, elem: "flying" } } },
    { id: 22, name: "ARCANINE", category: "fire", type: "fire", hp: 290, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/59.png",
      attacks: { a1: { name: "FLAME WHEEL", dmg: 40, elem: "fire" }, a2: { name: "FLAMETHROWER", dmg: 50, elem: "fire" }, a3: { name: "EXTREME SPEED", dmg: 45, elem: "normal" } } },
    { id: 23, name: "MAGMORTAR", category: "fire", type: "fire", hp: 275, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/467.png",
      attacks: { a1: { name: "LAVA PLUME", dmg: 42, elem: "fire" }, a2: { name: "FIRE PUNCH", dmg: 45, elem: "fire" }, a3: { name: "FLAMETHROWER", dmg: 50, elem: "fire" } } },
    { id: 24, name: "INFERNAPE", category: "fire", type: "fire", hp: 270, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/392.png",
      attacks: { a1: { name: "FLAME KICK", dmg: 40, elem: "fire" }, a2: { name: "CLOSE COMBAT", dmg: 50, elem: "fighting" }, a3: { name: "BLAZE KICK", dmg: 48, elem: "fire" } } },
    { id: 25, name: "TYPHLOSION", category: "fire", type: "fire", hp: 280, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/157.png",
      attacks: { a1: { name: "ERUPTION", dmg: 58, elem: "fire" }, a2: { name: "FLAMETHROWER", dmg: 48, elem: "fire" }, a3: { name: "FLAME WHEEL", dmg: 40, elem: "fire" } } },
    { id: 26, name: "FLAREON", category: "fire", type: "fire", hp: 275, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/136.png",
      attacks: { a1: { name: "FIRE FANG", dmg: 42, elem: "fire" }, a2: { name: "FLAMETHROWER", dmg: 50, elem: "fire" }, a3: { name: "TAKE DOWN", dmg: 45, elem: "normal" } } },
    { id: 27, name: "MAGMAR", category: "fire", type: "fire", hp: 265, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/126.png",
      attacks: { a1: { name: "FIRE PUNCH", dmg: 42, elem: "fire" }, a2: { name: "FLAMETHROWER", dmg: 48, elem: "fire" }, a3: { name: "SMOKESCREEN", dmg: 35, elem: "normal" } } },
    { id: 28, name: "NINETALES", category: "fire", type: "fire", hp: 260, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/38.png",
      attacks: { a1: { name: "FLAME WHEEL", dmg: 40, elem: "fire" }, a2: { name: "FLAMETHROWER", dmg: 50, elem: "fire" }, a3: { name: "FIRE BLAST", dmg: 55, elem: "fire" } } },
    { id: 29, name: "RAPIDASH", category: "fire", type: "fire", hp: 270, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/78.png",
      attacks: { a1: { name: "FLAME CHARGE", dmg: 42, elem: "fire" }, a2: { name: "FLAMETHROWER", dmg: 48, elem: "fire" }, a3: { name: "MEGAHORN", dmg: 45, elem: "bug" } } },
    { id: 30, name: "PYROAR", category: "fire", type: "fire", hp: 285, sprite: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/668.png",
      attacks: { a1: { name: "FIRE FANG", dmg: 42, elem: "fire" }, a2: { name: "FLAMETHROWER", dmg: 50, elem: "fire" }, a3: { name: "HYPER BEAM", dmg: 52, elem: "normal" } } }
];

const typeAdvantage = {
    ground: { strong: ["fire"], weak: ["water"] },
    water: { strong: ["fire", "ground"], weak: [] },
    fire: { strong: [], weak: ["water", "ground"] }
};

// ========== AUDIO SYSTEM ==========
let audioContext = null;
let bgmGain = null;
let sfxGain = null;
let bgmInterval = null;
let bgmVolume = 50;
let sfxVolume = 70;
let bgmEnabled = false;

function initAudio() {
    if (audioContext) return;
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    bgmGain = audioContext.createGain();
    sfxGain = audioContext.createGain();
    bgmGain.connect(audioContext.destination);
    sfxGain.connect(audioContext.destination);
    updateAudioVolumes();
}

function updateAudioVolumes() {
    if (bgmGain) bgmGain.gain.value = bgmVolume / 100;
    if (sfxGain) sfxGain.gain.value = sfxVolume / 100;
}

function playSound(type, frequency = 440, duration = 0.2) {
    if (!audioContext || sfxVolume <= 0) return;
    try {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.connect(gain);
        gain.connect(sfxGain);
        oscillator.type = type === 'hit' ? 'sawtooth' : (type === 'heal' ? 'sine' : (type === 'rage' ? 'square' : 'triangle'));
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.3, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + duration);
    } catch(e) { console.log("Audio error:", e); }
}

function playHitSound() { playSound('hit', 300, 0.15); }
function playHealSound() { playSound('heal', 523.25, 0.3); }
function playRageSound() { playSound('rage', 200, 0.4); for(let i=0;i<3;i++) setTimeout(()=>playSound('rage', 300, 0.2), i*100); }
function playVictorySound() { playSound('heal', 659.25, 0.5); setTimeout(()=>playSound('heal', 783.99, 0.5), 200); setTimeout(()=>playSound('heal', 987.77, 0.8), 500); }
function playClickSound() { playSound('click', 440, 0.1); }
function playWinSound() { playSound('heal', 523.25, 0.3); setTimeout(()=>playSound('heal', 659.25, 0.3), 150); }
function playBattleWinSound() { for(let i=0;i<3;i++) setTimeout(()=>playSound('heal', 440 + i*100, 0.2), i*150); }
function playTestBGM() { if(!audioContext) initAudio(); for(let i=0;i<4;i++) setTimeout(()=>playSound('hit', 262 + i*50, 0.2), i*150); }

function startBGM() {
    if (!audioContext) initAudio();
    if (bgmInterval) clearInterval(bgmInterval);
    let note = 0;
    const notes = [262, 294, 330, 349, 392, 440, 494, 523];
    bgmInterval = setInterval(() => {
        if (bgmVolume > 0 && audioContext && bgmEnabled) {
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();
            osc.connect(gain);
            gain.connect(bgmGain);
            osc.type = 'sine';
            osc.frequency.value = notes[note % notes.length];
            gain.gain.setValueAtTime(0.15, audioContext.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.3);
            osc.start();
            osc.stop(audioContext.currentTime + 0.3);
            note++;
        }
    }, 400);
}

function stopBGM() {
    if (bgmInterval) clearInterval(bgmInterval);
    bgmInterval = null;
}

// ========== WIN NOTIFICATION FUNCTION ==========
function showWinNotification(message, type = 'round') {
    const existing = document.querySelector('.win-notification');
    if (existing) existing.remove();
    
    const notif = document.createElement('div');
    notif.className = 'win-notification';
    
    if (type === 'round') {
        notif.classList.add('small');
        notif.textContent = `🏆 ${message} 🏆`;
    } else if (type === 'battle') {
        notif.classList.add('battle');
        notif.textContent = `⚔️ ${message} ⚔️`;
    } else {
        notif.classList.add('victory');
        notif.textContent = `👑 ${message} 👑`;
    }
    
    document.body.appendChild(notif);
    
    if (type === 'round') playWinSound();
    else if (type === 'battle') playBattleWinSound();
    else playVictorySound();
    
    const playerCard = document.getElementById('playerCard');
    if (playerCard) {
        playerCard.classList.add('round-win-flash');
        setTimeout(() => playerCard.classList.remove('round-win-flash'), 500);
    }
    
    setTimeout(() => {
        if (notif && notif.parentNode) notif.remove();
    }, 1500);
}

// ========== GAME STATE ==========
let currentPlayer, currentOpponent, playerHP, opponentHP;
let playerRoundWins = 0, enemyRoundWins = 0;
let currentBattle = 1, currentRound = 1;
let playerBattlesWon = 0;
let isPlayerTurn = true, isBattleActive = false, waiting = false;
let playerRage = 0, enemyRage = 0, rageUsed = false, enemyRageUsed = false;
let currentCategory = "all";
let isPaused = false;

// DOM Elements
const mainMenu = document.getElementById('mainMenu');
const settingsPanel = document.getElementById('settingsPanel');
const howToPlayPanel = document.getElementById('howToPlayPanel');
const selectionScreen = document.getElementById('selectionScreen');
const battleScreen = document.getElementById('battleScreen');
const pokemonGrid = document.getElementById('pokemonGrid');
const victoryScreen = document.getElementById('victoryScreen');
const pauseMenu = document.getElementById('pauseMenu');

const playerNameSpan = document.getElementById('playerName');
const enemyNameSpan = document.getElementById('enemyName');
const playerSprite = document.getElementById('playerSprite');
const enemySprite = document.getElementById('enemySprite');
const playerHpFill = document.getElementById('playerHpFill');
const enemyHpFill = document.getElementById('enemyHpFill');
const playerHpCurrent = document.getElementById('playerHpCurrent');
const playerHpMax = document.getElementById('playerHpMax');
const enemyHpCurrent = document.getElementById('enemyHpCurrent');
const enemyHpMax = document.getElementById('enemyHpMax');
const playerRageFill = document.getElementById('playerRageFill');
const enemyRageFill = document.getElementById('enemyRageFill');
const playerRagePercent = document.getElementById('playerRagePercent');
const enemyRagePercent = document.getElementById('enemyRagePercent');
const playerWinsSpan = document.getElementById('playerWins');
const enemyWinsSpan = document.getElementById('enemyWins');
const impactText = document.getElementById('impactText');
const logArea = document.getElementById('logArea');
const playerRageAlert = document.getElementById('playerRageAlert');
const enemyRageAlert = document.getElementById('enemyRageAlert');
const attack1Btn = document.getElementById('attack1Btn');
const attack2Btn = document.getElementById('attack2Btn');
const attack3Btn = document.getElementById('attack3Btn');
const healBtn = document.getElementById('healBtn');
const rageBtn = document.getElementById('rageArtBtn');
const playerCanvas = document.getElementById('playerEffectCanvas');
const enemyCanvas = document.getElementById('enemyEffectCanvas');
const currentBattleNumSpan = document.getElementById('currentBattleNum');
const currentRoundNumSpan = document.getElementById('currentRoundNum');

function addLog(msg, isCritical = false) {
    const p = document.createElement('p');
    p.textContent = msg;
    p.style.color = isCritical ? '#ffcc00' : '#aaa';
    logArea.appendChild(p);
    logArea.scrollTop = logArea.scrollHeight;
    while (logArea.children.length > 5) logArea.removeChild(logArea.firstChild);
}

function showImpact(text, isCritical = false) {
    impactText.textContent = text;
    impactText.style.color = isCritical ? '#ff4400' : '#ffcc00';
    setTimeout(() => { impactText.textContent = 'FIGHT!'; impactText.style.color = '#ffcc00'; }, 1000);
}

function createRockFallEffect(canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    canvas.width = w; canvas.height = h;
    let rocks = [];
    for (let i = 0; i < 20; i++) rocks.push({ x: Math.random() * w, y: -50 - Math.random() * 150, size: Math.random() * 25 + 10, speed: Math.random() * 6 + 4 });
    let frame = 0;
    function animate() {
        ctx.clearRect(0, 0, w, h);
        let alive = false;
        for (let r of rocks) if (r.y < h + 150) { alive = true; r.y += r.speed; ctx.fillStyle = `rgba(120,70,30,${1 - r.y/h})`; ctx.fillRect(r.x - r.size/2, r.y - r.size/2, r.size, r.size); }
        if (alive && frame < 45) { requestAnimationFrame(animate); frame++; } else ctx.clearRect(0, 0, w, h);
    }
    animate();
}

function createFireExplosionEffect(canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    canvas.width = w; canvas.height = h;
    let particles = [];
    for (let i = 0; i < 80; i++) particles.push({ x: w/2, y: h/2, vx: (Math.random() - 0.5) * 12, vy: (Math.random() - 0.5) * 12 - 5, life: 1, size: Math.random() * 12 + 5, color: `hsl(${Math.random() * 40 + 20}, 100%, 55%)` });
    let frame = 0;
    function animate() {
        ctx.clearRect(0, 0, w, h);
        let alive = false;
        for (let p of particles) if (p.life > 0) { alive = true; p.x += p.vx; p.y += p.vy; p.life -= 0.04; p.size *= 0.96; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2); ctx.fillStyle = p.color; ctx.fill(); }
        if (alive && frame < 35) { requestAnimationFrame(animate); frame++; } else ctx.clearRect(0, 0, w, h);
    }
    animate();
}

function createWaterSplashEffect(canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    canvas.width = w; canvas.height = h;
    let drops = [];
    for (let i = 0; i < 70; i++) drops.push({ x: w/2 + (Math.random() - 0.5) * w, y: h/2 + (Math.random() - 0.5) * h, vx: (Math.random() - 0.5) * 8, vy: (Math.random() - 0.5) * 8, life: 1, size: Math.random() * 10 + 3, color: `hsl(${Math.random() * 60 + 180}, 80%, 60%)` });
    let frame = 0;
    function animate() {
        ctx.clearRect(0, 0, w, h);
        let alive = false;
        for (let d of drops) if (d.life > 0) { alive = true; d.x += d.vx; d.y += d.vy; d.life -= 0.03; d.size *= 0.96; ctx.beginPath(); ctx.arc(d.x, d.y, d.size * d.life, 0, Math.PI * 2); ctx.fillStyle = d.color; ctx.fill(); }
        if (alive && frame < 35) { requestAnimationFrame(animate); frame++; } else ctx.clearRect(0, 0, w, h);
    }
    animate();
}

function addEffect(target, elem) {
    const canvas = target === 'player' ? playerCanvas : enemyCanvas;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width; canvas.height = rect.height;
    if (elem === 'rock') createRockFallEffect(canvas);
    else if (elem === 'fire') createFireExplosionEffect(canvas);
    else createWaterSplashEffect(canvas);
}

function shake(target) {
    const el = target === 'player' ? document.getElementById('playerCard') : document.getElementById('enemyCard');
    el.style.animation = 'shakeAnim 0.3s ease';
    setTimeout(() => el.style.animation = '', 300);
}

function renderGrid() {
    pokemonGrid.innerHTML = '';
    const filtered = currentCategory === 'all' ? allPokemons : allPokemons.filter(p => p.category === currentCategory);
    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'pokemon-select-card';
        card.innerHTML = `<img src="${p.sprite}"><h3>${p.name}</h3><div class="pokemon-category type-${p.category}">${p.category.toUpperCase()}</div>`;
        card.onclick = () => { playClickSound(); initGame(p.id); };
        pokemonGrid.appendChild(card);
    });
}

function updateUI() {
    let playerPercent = (playerHP / currentPlayer.hp) * 100;
    playerHpFill.style.width = `${playerPercent}%`;
    playerHpCurrent.textContent = Math.max(0, playerHP);
    playerHpMax.textContent = currentPlayer.hp;
    
    let enemyPercent = (opponentHP / currentOpponent.hp) * 100;
    enemyHpFill.style.width = `${enemyPercent}%`;
    enemyHpCurrent.textContent = Math.max(0, opponentHP);
    enemyHpMax.textContent = currentOpponent.hp;
    
    playerRageFill.style.width = `${(playerRage/100)*100}%`;
    enemyRageFill.style.width = `${(enemyRage/100)*100}%`;
    playerRagePercent.textContent = Math.floor(playerRage);
    enemyRagePercent.textContent = Math.floor(enemyRage);
    
    if (playerRage >= 100 && !rageUsed && isBattleActive) { 
        playerRageAlert.classList.remove('hidden'); 
        rageBtn.disabled = false; 
    } else { 
        playerRageAlert.classList.add('hidden'); 
        if (!rageUsed) rageBtn.disabled = true; 
    }
    
    if (enemyRage >= 100 && !enemyRageUsed && isBattleActive) {
        enemyRageAlert.classList.remove('hidden');
    } else {
        enemyRageAlert.classList.add('hidden');
    }
    
    currentBattleNumSpan.textContent = currentBattle;
    currentRoundNumSpan.textContent = currentRound;
}

function calcDamage(base, attackElem, defType) {
    let mult = 1, msg = "";
    if (typeAdvantage[attackElem]?.strong?.includes(defType)) { mult = 1.5; msg = "SUPER EFFECTIVE!"; }
    else if (typeAdvantage[attackElem]?.weak?.includes(defType)) { mult = 0.75; msg = "NOT VERY EFFECTIVE..."; }
    const isCrit = Math.random() < 0.15;
    if (isCrit) { mult *= 2; msg = "CRITICAL HIT! " + msg; }
    return { dmg: Math.floor(base * mult * (0.9 + Math.random() * 0.2)), msg, isCrit };
}

function dodge() { return Math.random() < 0.2; }

function setBtns(enabled) {
    attack1Btn.disabled = !enabled;
    attack2Btn.disabled = !enabled;
    attack3Btn.disabled = !enabled;
    healBtn.disabled = !enabled;
    if (playerRage < 100 || rageUsed) rageBtn.disabled = true;
    else rageBtn.disabled = !enabled;
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

async function enemyAction() {
    if (!isBattleActive || isPlayerTurn || isPaused) return;
    
    if (enemyRage >= 100 && !enemyRageUsed) {
        enemyRageUsed = true;
        addLog(`⚠️ ${currentOpponent.name} UNLEASHES RAGE ART! ⚠️`, true);
        showImpact("ENEMY RAGE ART!", true);
        addEffect('player', 'rock');
        shake('player');
        playRageSound();
        await delay(600);
        playerHP = Math.max(0, playerHP - 70);
        updateUI();
        addLog(`💀 RAGE ART dealt 70 DAMAGE! 💀`, true);
        if (playerHP <= 0) { endRound(false); return; }
        enemyRage = 0;
        updateUI();
    }
    
    setBtns(false);
    await delay(500);
    const calc = calcDamage(42, currentOpponent.type, currentPlayer.type);
    let effectElem = currentOpponent.type === 'ground' ? 'rock' : (currentOpponent.type === 'water' ? 'water' : 'fire');
    addEffect('player', effectElem);
    shake('player');
    addLog(`${currentOpponent.name} attacks!`, false);
    if (calc.msg) addLog(calc.msg, calc.isCrit);
    if (dodge()) { 
        addLog(`${currentPlayer.name} DODGED!`, false); 
        showImpact("DODGE!"); 
    } else {
        playerHP = Math.max(0, playerHP - calc.dmg);
        updateUI();
        addLog(`${currentPlayer.name} took ${calc.dmg} damage!`, calc.isCrit);
        showImpact("HIT!", calc.isCrit);
        playHitSound();
        playerRage = Math.min(100, playerRage + 15);
        if (playerHP <= 0) { endRound(false); return; }
    }
    isPlayerTurn = true;
    if (!isPaused && isBattleActive) setBtns(true);
}

async function playerAction(attackKey) {
    if (!isBattleActive || !isPlayerTurn || waiting || isPaused) return;
    waiting = true;
    setBtns(false);
    const atk = currentPlayer.attacks[attackKey];
    addLog(`${currentPlayer.name}: ${atk.name}!`, false);
    const calc = calcDamage(atk.dmg, atk.elem, currentOpponent.type);
    let effectElem = atk.elem === 'ground' ? 'rock' : (atk.elem === 'water' ? 'water' : 'fire');
    addEffect('enemy', effectElem);
    shake('enemy');
    if (calc.msg) addLog(calc.msg, calc.isCrit);
    if (dodge()) { 
        addLog(`${currentOpponent.name} DODGED!`, false); 
        showImpact("DODGE!"); 
    } else {
        opponentHP = Math.max(0, opponentHP - calc.dmg);
        updateUI();
        addLog(`Dealt ${calc.dmg} damage!`, calc.isCrit);
        showImpact(atk.name.split(' ')[0], calc.isCrit);
        playHitSound();
        playerRage = Math.min(100, playerRage + 20);
        enemyRage = Math.min(100, enemyRage + 10);
        if (opponentHP <= 0) { endRound(true); waiting = false; return; }
    }
    isPlayerTurn = false;
    waiting = false;
    await enemyAction();
}

async function healAction() {
    if (!isBattleActive || !isPlayerTurn || waiting || isPaused) return;
    waiting = true;
    setBtns(false);
    const healAmt = Math.min(30, currentPlayer.hp - playerHP);
    if (healAmt <= 0) { 
        addLog("Already at full health!"); 
        waiting = false; 
        setBtns(true); 
        return; 
    }
    addLog(`${currentPlayer.name} used HEAL!`, false);
    showImpact("HEAL");
    addEffect('player', 'water');
    playHealSound();
    playerHP += healAmt;
    updateUI();
    addLog(`Recovered ${healAmt} HP!`);
    playerRage = Math.min(100, playerRage + 10);
    isPlayerTurn = false;
    waiting = false;
    await enemyAction();
}

async function playerRageArt() {
    if (!isBattleActive || !isPlayerTurn || waiting || playerRage < 100 || rageUsed || isPaused) return;
    waiting = true; 
    rageUsed = true;
    setBtns(false); 
    rageBtn.disabled = true; 
    playerRageAlert.classList.add('hidden');
    addLog("🔥 RAGE ART ACTIVATED! 🔥", true);
    showImpact("RAGE ART!", true);
    addEffect('enemy', 'rock');
    shake('enemy');
    playRageSound();
    await delay(600);
    opponentHP = Math.max(0, opponentHP - 85);
    updateUI();
    addLog(`💀 RAGE ART dealt 85 DAMAGE! 💀`, true);
    if (opponentHP <= 0) { 
        endRound(true); 
        waiting = false; 
        return; 
    }
    playerRage = 0;
    isPlayerTurn = false;
    waiting = false;
    await enemyAction();
}

function endRound(playerWon) {
    isBattleActive = false;
    setBtns(false);
    if (playerWon) {
        playerRoundWins++;
        playerWinsSpan.textContent = playerRoundWins;
        addLog(`🏆 ROUND ${currentRound} VICTORY! 🏆`, true);
        showImpact("ROUND WIN!", true);
        showWinNotification(`ROUND ${currentRound} VICTORY!`, 'round');
        
        if (playerRoundWins >= 2) {
            playerBattlesWon++;
            addLog(`🎉 BATTLE ${currentBattle} VICTORY! (${playerBattlesWon}/3) 🎉`, true);
            showWinNotification(`BATTLE ${currentBattle} VICTORY!`, 'battle');
            
            if (playerBattlesWon >= 3) {
                showWinNotification(`CHAMPION! YOU WON 3 BATTLES!`, 'victory');
                playVictorySound();
                victoryScreen.classList.remove('hidden');
                battleScreen.classList.add('hidden');
                stopBGM();
                return;
            } else {
                currentBattle++;
                currentRound = 1;
                playerRoundWins = 0;
                enemyRoundWins = 0;
                playerWinsSpan.textContent = "0";
                enemyWinsSpan.textContent = "0";
                startNewBattle();
            }
        } else {
            currentRound++;
            startNewRound();
        }
    } else {
        enemyRoundWins++;
        enemyWinsSpan.textContent = enemyRoundWins;
        addLog(`💀 ROUND ${currentRound} LOSS! 💀`, true);
        if (enemyRoundWins >= 2) {
            addLog(`❌ BATTLE ${currentBattle} LOST! RESTARTING FROM BEGINNING! ❌`, true);
            playerBattlesWon = 0;
            currentBattle = 1;
            currentRound = 1;
            playerRoundWins = 0;
            enemyRoundWins = 0;
            playerWinsSpan.textContent = "0";
            enemyWinsSpan.textContent = "0";
            startNewBattle();
        } else {
            currentRound++;
            startNewRound();
        }
    }
}

function startNewRound() {
    opponentHP = currentOpponent.hp;
    playerHP = currentPlayer.hp;
    playerRage = 0; 
    enemyRage = 0; 
    rageUsed = false; 
    enemyRageUsed = false;
    updateUI();
    isBattleActive = true; 
    isPlayerTurn = true;
    setBtns(true);
    addLog(`=== ROUND ${currentRound} START! ===`);
    addLog("FIGHT!");
    showImpact("FIGHT!");
}

function startNewBattle() {
    // Generate RANDOM enemy for this battle (different type from player)
    const randomOpponentsList = allPokemons.filter(p => p.category !== currentPlayer.category);
    const rand = randomOpponentsList[Math.floor(Math.random() * randomOpponentsList.length)];
    currentOpponent = { 
        name: rand.name, 
        type: rand.type, 
        hp: rand.hp, 
        sprite: rand.sprite 
    };
    opponentHP = currentOpponent.hp;
    playerHP = currentPlayer.hp;
    playerRage = 0; 
    enemyRage = 0; 
    rageUsed = false; 
    enemyRageUsed = false;
    enemyNameSpan.textContent = currentOpponent.name;
    enemySprite.src = currentOpponent.sprite;
    updateUI();
    document.getElementById('attack1Name').textContent = currentPlayer.attacks.a1.name;
    document.getElementById('attack2Name').textContent = currentPlayer.attacks.a2.name;
    document.getElementById('attack3Name').textContent = currentPlayer.attacks.a3.name;
    isBattleActive = true; 
    isPlayerTurn = true;
    setBtns(true);
    logArea.innerHTML = '';
    addLog(`⚔️ BATTLE ${currentBattle}/3: ${currentPlayer.name} vs ${currentOpponent.name}! ⚔️`);
    addLog(`ROUND ${currentRound}/3 - FIGHT!`);
    showImpact("FIGHT!");
}

function initGame(id) {
    const selected = allPokemons.find(p => p.id === id);
    currentPlayer = JSON.parse(JSON.stringify(selected));
    playerHP = currentPlayer.hp;
    playerBattlesWon = 0;
    currentBattle = 1;
    currentRound = 1;
    playerRoundWins = 0;
    enemyRoundWins = 0;
    playerRage = 0; 
    enemyRage = 0; 
    rageUsed = false; 
    enemyRageUsed = false;
    playerNameSpan.textContent = currentPlayer.name;
    playerSprite.src = currentPlayer.sprite;
    playerHpMax.textContent = currentPlayer.hp;
    playerHpCurrent.textContent = playerHP;
    playerWinsSpan.textContent = "0";
    enemyWinsSpan.textContent = "0";
    selectionScreen.classList.add('hidden');
    battleScreen.classList.remove('hidden');
    bgmEnabled = true;
    startBGM();
    startNewBattle();
}

// Menu Functions
function openPauseMenu() { 
    if (isBattleActive) { 
        isPaused = true; 
        pauseMenu.classList.remove('hidden'); 
        setBtns(false); 
        playClickSound(); 
    } 
}

function closePauseMenu() { 
    isPaused = false; 
    pauseMenu.classList.add('hidden'); 
    if (isBattleActive && isPlayerTurn) setBtns(true); 
    playClickSound(); 
}

function returnToMainMenu() { 
    isPaused = false; 
    pauseMenu.classList.add('hidden'); 
    isBattleActive = false; 
    battleScreen.classList.add('hidden'); 
    selectionScreen.classList.add('hidden'); 
    mainMenu.classList.remove('hidden'); 
    stopBGM(); 
    bgmEnabled = false; 
    playClickSound(); 
}

function openSettingsFromPause() { 
    closePauseMenu(); 
    settingsPanel.classList.remove('hidden'); 
    playClickSound(); 
}

// Event Listeners
document.getElementById('startGameBtn').onclick = () => { 
    playClickSound(); 
    initAudio(); 
    mainMenu.classList.add('hidden'); 
    selectionScreen.classList.remove('hidden'); 
};

document.getElementById('settingsBtn').onclick = () => { 
    playClickSound(); 
    initAudio(); 
    settingsPanel.classList.remove('hidden'); 
};

document.getElementById('howToPlayBtn').onclick = () => { 
    playClickSound(); 
    howToPlayPanel.classList.remove('hidden'); 
};

document.getElementById('closeSettingsBtn').onclick = () => { 
    playClickSound(); 
    settingsPanel.classList.add('hidden'); 
};

document.getElementById('closeHtpBtn').onclick = () => { 
    playClickSound(); 
    howToPlayPanel.classList.add('hidden'); 
};

document.getElementById('saveSettingsBtn').onclick = () => { 
    bgmVolume = parseInt(document.getElementById('bgmVolume').value); 
    sfxVolume = parseInt(document.getElementById('sfxVolume').value); 
    updateAudioVolumes(); 
    settingsPanel.classList.add('hidden'); 
    playClickSound(); 
};

document.getElementById('bgmVolume').oninput = (e) => { 
    bgmVolume = parseInt(e.target.value); 
    document.getElementById('bgmValue').textContent = e.target.value + '%'; 
    if(bgmGain) bgmGain.gain.value = bgmVolume/100; 
};

document.getElementById('sfxVolume').oninput = (e) => { 
    sfxVolume = parseInt(e.target.value); 
    document.getElementById('sfxValue').textContent = e.target.value + '%'; 
    if(sfxGain) sfxGain.gain.value = sfxVolume/100; 
};

document.getElementById('testBgmBtn').onclick = () => { 
    initAudio(); 
    playTestBGM(); 
};

document.getElementById('testSfxBtn').onclick = () => { 
    initAudio(); 
    playHitSound(); 
};

document.getElementById('darkModeBtn').onclick = (e) => { 
    let dark = e.target.textContent === 'OFF'; 
    e.target.textContent = dark ? 'ON' : 'OFF'; 
    document.body.style.background = dark ? '#000' : '#0a0a0a'; 
    playClickSound(); 
};

document.getElementById('menuButton').onclick = openPauseMenu;
document.getElementById('resumeBtn').onclick = closePauseMenu;
document.getElementById('pauseMainMenuBtn').onclick = returnToMainMenu;
document.getElementById('pauseSettingsBtn').onclick = openSettingsFromPause;
document.getElementById('closePauseBtn').onclick = closePauseMenu;
document.getElementById('playAgainVictoryBtn').onclick = () => { 
    playClickSound(); 
    victoryScreen.classList.add('hidden'); 
    selectionScreen.classList.remove('hidden'); 
    stopBGM(); 
    bgmEnabled = false; 
};

document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.cat;
        renderGrid();
        playClickSound();
    };
});

attack1Btn.onclick = () => playerAction('a1');
attack2Btn.onclick = () => playerAction('a2');
attack3Btn.onclick = () => playerAction('a3');
healBtn.onclick = healAction;
rageBtn.onclick = playerRageArt;

renderGrid();