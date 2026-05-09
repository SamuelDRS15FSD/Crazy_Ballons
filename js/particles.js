// Sistema de partículas para explosiones y textos flotantes

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        
        // Dispersión radial aleatoria
        const angle = randomRange(0, Math.PI * 2);
        const velocity = randomRange(50, 300);
        this.vx = Math.cos(angle) * velocity;
        this.vy = Math.sin(angle) * velocity;
        
        this.radius = randomRange(3, 8);
        this.alpha = 1;
        this.decay = randomRange(0.5, 2); // velocidad de desvanecimiento
        this.gravity = 300;
    }

    update(deltaTime) {
        this.x += this.vx * deltaTime;
        this.y += this.vy * deltaTime;
        this.vy += this.gravity * deltaTime;
        this.alpha -= this.decay * deltaTime;
    }

    draw(ctx) {
        if (this.alpha <= 0) return;
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

class TextParticle {
    constructor(x, y, text, color, scale = 1) {
        this.x = x;
        this.y = y;
        this.text = text;
        this.color = color;
        this.scale = scale;
        
        this.vy = -100; // sube
        this.alpha = 1;
        this.decay = 0.8;
    }

    update(deltaTime) {
        this.y += this.vy * deltaTime;
        this.alpha -= this.decay * deltaTime;
    }

    draw(ctx) {
        if (this.alpha <= 0) return;
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.font = `bold ${24 * this.scale}px Nunito`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Borde
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.strokeText(this.text, this.x, this.y);
        ctx.fillText(this.text, this.x, this.y);
        ctx.restore();
    }
}

const ParticleManager = {
    particles: [],
    texts: [],

    createExplosion(x, y, color, count = 15) {
        for (let i = 0; i < count; i++) {
            this.particles.push(new Particle(x, y, color));
        }
    },

    createText(x, y, text, color = '#FF9500', scale = 1) {
        this.texts.push(new TextParticle(x, y, text, color, scale));
    },

    update(deltaTime) {
        // Actualizar partículas
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.update(deltaTime);
            if (p.alpha <= 0) {
                this.particles.splice(i, 1);
            }
        }
        
        // Actualizar textos
        for (let i = this.texts.length - 1; i >= 0; i--) {
            const t = this.texts[i];
            t.update(deltaTime);
            if (t.alpha <= 0) {
                this.texts.splice(i, 1);
            }
        }
    },

    draw(ctx) {
        this.particles.forEach(p => p.draw(ctx));
        this.texts.forEach(t => t.draw(ctx));
    },

    clear() {
        this.particles = [];
        this.texts = [];
    }
};
