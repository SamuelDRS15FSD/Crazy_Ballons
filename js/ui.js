// UI Manager

const UIManager = {
    elements: {
        score: document.getElementById('score'),
        lives: document.getElementById('lives'),
        time: document.getElementById('time'),
        level: document.getElementById('level'),
        
        hud: document.getElementById('hud'),
        startScreen: document.getElementById('start-screen'),
        gameOverScreen: document.getElementById('game-over-screen'),
        levelScreen: document.getElementById('level-screen'),
        victoryScreen: document.getElementById('victory-screen'),
        pauseScreen: document.getElementById('pause-screen'),
        
        finalScore: document.getElementById('final-score'),
        levelTitle: document.getElementById('level-title'),
        
        btnStart: document.getElementById('btn-start'),
        btnRestart: document.getElementById('btn-restart'),
        btnNextLevel: document.getElementById('btn-next-level'),
        btnPlayAgain: document.getElementById('btn-play-again'),
        btnPause: document.getElementById('btn-pause'),
        btnResume: document.getElementById('btn-resume')
    },

    updateScore(score) {
        this.elements.score.innerText = score;
    },

    updateLives(lives) {
        this.elements.lives.innerText = lives;
    },

    updateTime(time) {
        this.elements.time.innerText = Math.ceil(time);
        if (time <= 5) {
            this.elements.time.style.color = 'var(--danger-color)';
        } else {
            this.elements.time.style.color = 'inherit';
        }
    },

    updateLevel(level) {
        this.elements.level.innerText = level;
    },

    showScreen(screenId) {
        // Hide all screens
        this.elements.startScreen.classList.add('hidden');
        this.elements.gameOverScreen.classList.add('hidden');
        this.elements.levelScreen.classList.add('hidden');
        this.elements.victoryScreen.classList.add('hidden');
        this.elements.pauseScreen.classList.add('hidden');
        this.elements.hud.classList.add('hidden');

        if (screenId === 'start') {
            this.elements.startScreen.classList.remove('hidden');
        } else if (screenId === 'playing') {
            this.elements.hud.classList.remove('hidden');
        } else if (screenId === 'gameover') {
            this.elements.gameOverScreen.classList.remove('hidden');
        } else if (screenId === 'level') {
            this.elements.levelScreen.classList.remove('hidden');
        } else if (screenId === 'victory') {
            this.elements.victoryScreen.classList.remove('hidden');
        } else if (screenId === 'pause') {
            this.elements.pauseScreen.classList.remove('hidden');
            this.elements.hud.classList.remove('hidden'); // Mantener hud visible en pausa
        }
    },

    setLevelTitle(text) {
        this.elements.levelTitle.innerText = text;
    },

    setFinalScore(score) {
        this.elements.finalScore.innerText = score;
    }
};
