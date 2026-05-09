// Clase Balloon
class Balloon {
    constructor(x, y, radius, speed, type = 'normal') {
        this.x = x;
        this.y = y;
        this.baseRadius = radius;
        this.speed = speed;
        this.type = type;
        
        this.setupVisuals();
        
        // Simular movimiento ondulante
        this.baseX = x;
        this.wiggleSpeed = randomRange(0.02, 0.05);
        this.wiggleAmount = randomRange(10, 30);
        this.time = randomRange(0, Math.PI * 2);
    }

    get radius() {
        // Si hay powerup de tamaño, aplica el multiplicador
        // Pero no a las trampas
        if (this.type !== 'trap') {
            return this.baseRadius * PowerUps.getSizeMultiplier();
        }
        return this.baseRadius;
    }

    setupVisuals() {
        // Defaults (normal azul)
        this.color = '#007AFF'; 
        this.colorDark = '#0056b3';
        this.borderColor = null;
        this.hasAura = false;
        
        if (this.type === 'normal') {
            const colors = [
                {c: '#007AFF', d: '#0056b3'}, // Azul
                {c: '#34C759', d: '#248A3D'}, // Verde
                {c: '#FF9500', d: '#CC7700'}  // Naranja
            ];
            const sel = colors[randomInt(0, 2)];
            this.color = sel.c;
            this.colorDark = sel.d;
        } else if (this.type === 'trap') {
            this.color = '#1C1C1E'; // Negro mate
            this.colorDark = '#000000';
            this.borderColor = '#FF3B30'; // Borde rojo oscuro
        } else if (this.type === 'time') {
            this.color = '#FFCC00'; // Dorado
            this.colorDark = '#DDAA00';
            this.hasAura = true;
        } else if (this.type === 'slow') {
            this.color = '#5AC8FA'; // Azul hielo
            this.colorDark = '#00A2FF';
            this.hasAura = true;
        } else if (this.type === 'size') {
            this.color = '#AF52DE'; // Morado
            this.colorDark = '#8922C0';
            this.hasAura = true;
        } else if (this.type === 'life') {
            this.color = '#FF2D55'; // Rojo brillante/rosado
            this.colorDark = '#D0103A';
            this.hasAura = true;
        } else if (this.type === 'blackhole') {
            this.color = '#000000';
            this.colorDark = '#330066'; // Centro morado
            this.borderColor = '#AF52DE';
            this.hasAura = true;
        } else if (this.type === 'bomb') {
            this.color = '#8B0000'; // Rojo oscuro
            this.colorDark = '#500000';
            this.borderColor = '#FF9500';
            this.hasAura = true;
        }
    }

    update(deltaTime) {
        // Movimiento hacia arriba afectado por multiplicador (ralentizador)
        const currentSpeed = this.speed * PowerUps.getSpeedMultiplier();
        this.y -= currentSpeed * deltaTime;
        
        // Movimiento ondulante
        this.time += this.wiggleSpeed;
        this.x = this.baseX + Math.sin(this.time) * this.wiggleAmount;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);

        const currentRadius = this.radius;

        // Aura para especiales
        if (this.hasAura) {
            ctx.beginPath();
            ctx.arc(0, 0, currentRadius + 10 + Math.sin(this.time*5)*5, 0, Math.PI*2);
            ctx.fillStyle = `rgba(255, 255, 255, 0.3)`;
            ctx.fill();
        }

        // Cuerda
        ctx.beginPath();
        ctx.moveTo(0, currentRadius);
        ctx.quadraticCurveTo(-10, currentRadius + 15, 5, currentRadius + 30);
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Nudo
        ctx.beginPath();
        ctx.moveTo(-4, currentRadius);
        ctx.lineTo(4, currentRadius);
        ctx.lineTo(6, currentRadius + 6);
        ctx.lineTo(-6, currentRadius + 6);
        ctx.closePath();
        ctx.fillStyle = this.colorDark;
        ctx.fill();

        // Globo (cuerpo)
        ctx.beginPath();
        ctx.arc(0, 0, currentRadius, 0, Math.PI * 2);
        
        // Gradiente
        const gradient = ctx.createRadialGradient(-currentRadius * 0.3, -currentRadius * 0.3, currentRadius * 0.1, 0, 0, currentRadius);
        
        if (this.type === 'blackhole') {
            gradient.addColorStop(0, this.colorDark); 
            gradient.addColorStop(0.8, this.color);
        } else {
            gradient.addColorStop(0, '#FFFFFF'); // Brillo superior
            gradient.addColorStop(0.3, this.color);
            gradient.addColorStop(1, this.colorDark);
        }
        
        ctx.fillStyle = gradient;
        
        if (this.borderColor) {
            ctx.lineWidth = 4;
            ctx.strokeStyle = this.borderColor;
            ctx.stroke();
            
            // Pinchos trampa
            if (this.type === 'trap') {
                for(let i=0; i<8; i++){
                    const angle = (Math.PI*2/8) * i;
                    const px = Math.cos(angle) * (currentRadius + 4);
                    const py = Math.sin(angle) * (currentRadius + 4);
                    ctx.beginPath();
                    ctx.arc(px, py, 3, 0, Math.PI*2);
                    ctx.fillStyle = this.borderColor;
                    ctx.fill();
                }
            }
        }
        
        // Sombra suave
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 5;
        
        ctx.fill();

        // Brillo especular (Highlight) extra para Flat 2.0 (excepto trampas)
        if (this.type !== 'trap' && this.type !== 'blackhole') {
            ctx.shadowColor = 'transparent';
            ctx.beginPath();
            ctx.ellipse(-currentRadius * 0.3, -currentRadius * 0.4, currentRadius * 0.2, currentRadius * 0.1, Math.PI / -4, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.fill();
        }

        // Simbolos
        if (this.type === 'time') {
            ctx.fillStyle = '#fff';
            ctx.font = `bold ${currentRadius}px Nunito`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('+', 0, 0);
        } else if (this.type === 'life') {
            ctx.fillStyle = '#fff';
            ctx.font = `bold ${currentRadius}px Nunito`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('♥', 0, 0);
        } else if (this.type === 'bomb') {
            ctx.fillStyle = '#FF9500';
            ctx.font = `bold ${currentRadius*0.8}px Nunito`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('B', 0, 0);
        }

        ctx.restore();
    }
}
