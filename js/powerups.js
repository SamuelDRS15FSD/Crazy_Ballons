// Gestor de PowerUps y efectos globales temporales

const PowerUps = {
    activeEffects: {
        slow: { active: false, timer: 0, duration: 2000, multiplier: 0.5 },
        size: { active: false, timer: 0, duration: 10000, multiplier: 1.25 }
    },

    update(deltaTime) {
        // deltaTime está en segundos, así que convertimos a ms para comparar
        const dtMs = deltaTime * 1000;
        
        for (let effect in this.activeEffects) {
            let data = this.activeEffects[effect];
            if (data.active) {
                data.timer -= dtMs;
                if (data.timer <= 0) {
                    data.active = false;
                    data.timer = 0;
                    this.onEffectEnd(effect);
                }
            }
        }
    },

    activate(effectType) {
        if (this.activeEffects[effectType]) {
            this.activeEffects[effectType].active = true;
            this.activeEffects[effectType].timer = this.activeEffects[effectType].duration;
            this.onEffectStart(effectType);
        }
    },

    getSpeedMultiplier() {
        return this.activeEffects.slow.active ? this.activeEffects.slow.multiplier : 1;
    },

    getSizeMultiplier() {
        return this.activeEffects.size.active ? this.activeEffects.size.multiplier : 1;
    },

    onEffectStart(effect) {
        // Feedback visual global
        if (effect === 'slow') {
            document.getElementById('game-canvas').style.filter = 'hue-rotate(180deg) saturate(150%)';
        }
    },

    onEffectEnd(effect) {
        if (effect === 'slow') {
            document.getElementById('game-canvas').style.filter = 'none';
        }
    }
};
