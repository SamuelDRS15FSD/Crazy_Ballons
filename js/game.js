// Lógica principal y Game Loop

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

let gameWidth, gameHeight;
let lastTime = 0;
let animationFrameId;

// Game State
window.gameState = 'START'; // Exportar globalmente para audio BGM
let gameState = window.gameState;
let balloons = [];
let score = 0;
let lives = 3;
let currentLevelNumber = 1;
let currentLevelConfig;
let timeRemaining = 0;
let spawnTimer = 0;
let levelScore = 0; // Puntos ganados en este nivel (para el objetivo)

// Combo System
let comboMultiplier = 1;
let comboTimer = 0;
const COMBO_DURATION = 2; // 2 segundos para encadenar

function setGameState(state) {
    gameState = state;
    window.gameState = state;
}

function resizeCanvas() {
    gameWidth = window.innerWidth;
    gameHeight = window.innerHeight;
    
    const pixelRatio = window.devicePixelRatio || 1;
    canvas.width = gameWidth * pixelRatio;
    canvas.height = gameHeight * pixelRatio;
    ctx.scale(pixelRatio, pixelRatio);
}

window.addEventListener('resize', resizeCanvas);

// Input handling (Click y Touch)
function handleInput(e) {
    if (gameState !== 'PLAYING') return;
    
    let clientX, clientY;
    if (e.type === 'touchstart') {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
    } else {
        clientX = e.clientX;
        clientY = e.clientY;
    }

    // Comprobar colisiones desde arriba hacia abajo
    for (let i = balloons.length - 1; i >= 0; i--) {
        const balloon = balloons[i];
        const dist = Math.hypot(clientX - balloon.x, clientY - balloon.y);
        
        if (dist <= balloon.radius) {
            const popped = balloons.splice(i, 1)[0];
            
            // Lógica según tipo
            applyBalloonEffect(popped);
            
            checkLevelProgress();
            
            break; // Solo reventar uno por clic
        }
    }
}

function applyBalloonEffect(balloon) {
    // Generar explosión de partículas
    ParticleManager.createExplosion(balloon.x, balloon.y, balloon.color, 20);

    switch(balloon.type) {
        case 'normal':
            AudioManager.playPop();
            // Lógica de combo
            comboTimer = COMBO_DURATION;
            const pointsEarned = 1 * comboMultiplier;
            score += pointsEarned;
            levelScore += pointsEarned;
            
            UIManager.updateScore(score);
            
            if (comboMultiplier > 1) {
                ParticleManager.createText(balloon.x, balloon.y, `+${pointsEarned} x${comboMultiplier}`, '#FFCC00', 1 + (comboMultiplier*0.1));
            } else {
                ParticleManager.createText(balloon.x, balloon.y, `+${pointsEarned}`, '#FFFFFF', 1);
            }
            
            if (currentLevelNumber >= 7) {
                comboMultiplier++;
            }
            break;
        case 'trap':
            AudioManager.playTrap();
            lives--;
            UIManager.updateLives(lives);
            ParticleManager.createText(balloon.x, balloon.y, `-1 VIDA`, '#FF3B30', 1.5);
            
            comboMultiplier = 1;
            comboTimer = 0;
            
            if (lives <= 0) gameOver();
            break;
        case 'time':
            AudioManager.playPowerUp();
            timeRemaining += 5;
            UIManager.updateTime(timeRemaining);
            ParticleManager.createText(balloon.x, balloon.y, `+5s`, '#FFCC00', 1.2);
            break;
        case 'slow':
            AudioManager.playPowerUp();
            PowerUps.activate('slow');
            ParticleManager.createText(balloon.x, balloon.y, `LENTO`, '#5AC8FA', 1.2);
            break;
        case 'size':
            AudioManager.playPowerUp();
            PowerUps.activate('size');
            ParticleManager.createText(balloon.x, balloon.y, `GRANDES`, '#AF52DE', 1.2);
            break;
        case 'life':
            AudioManager.playPowerUp();
            lives++;
            UIManager.updateLives(lives);
            ParticleManager.createText(balloon.x, balloon.y, `+1 VIDA`, '#FF2D55', 1.5);
            break;
        case 'bomb':
            AudioManager.playBomb();
            ParticleManager.createText(balloon.x, balloon.y, `¡BOMBA!`, '#FF9500', 2);
            // Destruye todo lo visible
            const prevBalloons = balloons;
            balloons = [];
            prevBalloons.forEach(b => {
                ParticleManager.createExplosion(b.x, b.y, b.color, 10);
                if (b.type === 'normal') {
                    score++;
                    levelScore++;
                }
            });
            UIManager.updateScore(score);
            break;
        case 'blackhole':
            AudioManager.playPowerUp();
            ParticleManager.createText(balloon.x, balloon.y, `LIMPIEZA`, '#AF52DE', 1.5);
            // Absorbe trampas
            balloons = balloons.filter(b => {
                if (b.type === 'trap') {
                    ParticleManager.createExplosion(b.x, b.y, b.color, 10);
                    return false;
                }
                return true;
            });
            break;
    }
}

canvas.addEventListener('mousedown', handleInput);
canvas.addEventListener('touchstart', handleInput, {passive: false});
canvas.addEventListener('touchmove', e => e.preventDefault(), {passive: false});

function checkLevelProgress() {
    if (levelScore >= currentLevelConfig.target) {
        levelComplete();
    }
}

function init() {
    resizeCanvas();
    
    UIManager.elements.btnStart.addEventListener('click', () => resetAndStartGame(1));
    UIManager.elements.btnRestart.addEventListener('click', () => resetAndStartGame(1));
    UIManager.elements.btnPlayAgain.addEventListener('click', () => resetAndStartGame(1));
    UIManager.elements.btnNextLevel.addEventListener('click', startLevel);
    UIManager.elements.btnPause.addEventListener('click', togglePause);
    UIManager.elements.btnResume.addEventListener('click', togglePause);
    
    UIManager.showScreen('start');
    ctx.clearRect(0, 0, gameWidth, gameHeight);
}

function togglePause() {
    if (gameState === 'PLAYING') {
        setGameState('PAUSED');
        UIManager.showScreen('pause');
        AudioManager.stopBGM();
    } else if (gameState === 'PAUSED') {
        setGameState('PLAYING');
        UIManager.showScreen('playing');
        AudioManager.playBGM();
        lastTime = performance.now();
        gameLoop(lastTime);
    }
}

function resetAndStartGame(startLevelNumber) {
    AudioManager.init(); // Inicializar Audio Context (requiere iteraccion)
    score = 0;
    lives = 3;
    currentLevelNumber = startLevelNumber;
    UIManager.updateScore(score);
    UIManager.updateLives(lives);
    startLevel();
}

function startLevel() {
    setGameState('PLAYING');
    UIManager.showScreen('playing');
    AudioManager.playBGM(); // Empezar loop
    
    currentLevelConfig = getLevelConfig(currentLevelNumber);
    timeRemaining = currentLevelConfig.time;
    levelScore = 0;
    balloons = [];
    spawnTimer = 0;
    
    // Configurar fondo dinámico por nivel
    const levelColors = ['#E5E5EA', '#E0F7FA', '#FFF9C4', '#FCE4EC', '#F3E5F5', '#E8F5E9', '#FFF3E0', '#EFEBE9', '#ECEFF1', '#FFEB3B'];
    const bgOuter = ['#D1D1D6', '#B2EBF2', '#FFF59D', '#F48FB1', '#CE93D8', '#A5D6A7', '#FFCC80', '#BCAAA4', '#B0BEC5', '#FBC02D'];
    const bg1 = levelColors[(currentLevelNumber - 1) % levelColors.length];
    const bg2 = bgOuter[(currentLevelNumber - 1) % bgOuter.length];
    canvas.style.background = `radial-gradient(circle at center, ${bg1} 0%, ${bg2} 100%)`;
    
    // Limpiar PowerUps
    PowerUps.activeEffects.slow.active = false;
    PowerUps.activeEffects.size.active = false;
    PowerUps.onEffectEnd('slow');
    
    UIManager.updateLevel(currentLevelNumber);
    UIManager.updateTime(timeRemaining);

    lastTime = performance.now();
    
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    gameLoop(lastTime);
}

function levelComplete() {
    AudioManager.stopBGM();
    AudioManager.playLevelUp();
    
    setGameState('LEVEL_TRANSITION');
    if (currentLevelNumber >= 10) {
        setGameState('VICTORY');
        UIManager.showScreen('victory');
    } else {
        currentLevelNumber++;
        UIManager.setLevelTitle(`NIVEL ${currentLevelNumber-1} COMPLETADO`);
        UIManager.showScreen('level');
    }
}

function gameOver() {
    AudioManager.stopBGM();
    AudioManager.playGameOver();
    
    setGameState('GAMEOVER');
    UIManager.setFinalScore(score);
    UIManager.showScreen('gameover');
}

function gameLoop(currentTime) {
    if (gameState !== 'PLAYING') return;

    const deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;

    PowerUps.update(deltaTime);
    ParticleManager.update(deltaTime);

    // Combo timer decay
    if (comboTimer > 0) {
        comboTimer -= deltaTime;
        if (comboTimer <= 0) {
            comboTimer = 0;
            comboMultiplier = 1;
        }
    }

    update(deltaTime);
    draw();

    if (gameState === 'PLAYING') {
        animationFrameId = requestAnimationFrame(gameLoop);
    }
}

function spawnBalloon() {
    const radius = randomRange(30, 50);
    const x = randomRange(radius, gameWidth - radius);
    const y = gameHeight + radius;
    // Velocidad base + variacion aleatoria
    const speed = currentLevelConfig.speedBase + randomRange(-20, 50);
    
    // Determinar tipo
    let type = 'normal';
    const rand = Math.random();
    
    // 70% normal, 15% trampa, 15% especiales si están disponibles
    if (currentLevelConfig.types.length > 1) {
        if (rand > 0.70 && rand <= 0.85 && currentLevelConfig.types.includes('trap')) {
            type = 'trap';
        } else if (rand > 0.85) {
            // Especiales (excluyendo normal y trampa)
            const specials = currentLevelConfig.types.filter(t => t !== 'normal' && t !== 'trap');
            if (specials.length > 0) {
                type = specials[randomInt(0, specials.length - 1)];
            }
        }
    }
    
    balloons.push(new Balloon(x, y, radius, speed, type));
}

function update(deltaTime) {
    // Actualizar tiempo (Afectado por el ralentizador para que el jugador no pierda injustamente)
    const timeSpeed = PowerUps.getSpeedMultiplier();
    timeRemaining -= deltaTime * timeSpeed;
    
    if (timeRemaining <= 0) {
        timeRemaining = 0;
        UIManager.updateTime(0);
        gameOver();
        return;
    }
    UIManager.updateTime(timeRemaining);

    // Spawn de globos
    spawnTimer += deltaTime * 1000;
    // El spawn rate global se afecta por el ralentizador (salen más lento)
    const effectiveSpawnRate = currentLevelConfig.spawnRate / PowerUps.getSpeedMultiplier();
    
    if (spawnTimer >= effectiveSpawnRate) {
        spawnTimer = 0;
        spawnBalloon();
    }

    // Actualizar globos existentes
    for (let i = balloons.length - 1; i >= 0; i--) {
        const balloon = balloons[i];
        balloon.update(deltaTime);
        
        // Comprobar si escapó
        if (balloon.y < -balloon.radius - 20) {
            const popped = balloons.splice(i, 1)[0];
            
            // Solo penalizan los normales al escapar
            if (popped.type === 'normal') {
                lives--;
                UIManager.updateLives(lives);
                // Romper combo al escapar
                comboMultiplier = 1;
                comboTimer = 0;

                if (lives <= 0) {
                    gameOver();
                }
            }
        }
    }
}

function draw() {
    ctx.clearRect(0, 0, gameWidth, gameHeight);
    
    balloons.forEach(balloon => balloon.draw(ctx));
    ParticleManager.draw(ctx);
}

init();
