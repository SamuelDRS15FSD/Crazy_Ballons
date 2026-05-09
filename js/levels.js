// Configuración de niveles
const Levels = [
    { level: 1, time: 60, speedBase: 100, spawnRate: 1000, target: 15, types: ['normal'] },
    { level: 2, time: 50, speedBase: 110, spawnRate: 900, target: 20, types: ['normal'] },
    { level: 3, time: 40, speedBase: 115, spawnRate: 850, target: 25, types: ['normal', 'trap'] },
    { level: 4, time: 30, speedBase: 120, spawnRate: 800, target: 30, types: ['normal', 'trap', 'time'] },
    { level: 5, time: 20, speedBase: 125, spawnRate: 750, target: 40, types: ['normal', 'trap', 'time', 'slow'] },
    { level: 6, time: 20, speedBase: 130, spawnRate: 700, target: 45, types: ['normal', 'trap', 'time', 'slow'] }, // En spec "globos pequeños" pero por simplicidad solo los types base primero
    { level: 7, time: 20, speedBase: 135, spawnRate: 650, target: 50, types: ['normal', 'trap', 'time', 'slow', 'size'] },
    { level: 8, time: 20, speedBase: 140, spawnRate: 600, target: 60, types: ['normal', 'trap', 'time', 'slow', 'size', 'blackhole'] },
    { level: 9, time: 20, speedBase: 145, spawnRate: 550, target: 75, types: ['normal', 'trap', 'time', 'slow', 'size', 'blackhole', 'life', 'bomb'] },
    { level: 10, time: 20, speedBase: 150, spawnRate: 500, target: 100, types: ['normal', 'trap', 'time', 'slow', 'size', 'blackhole', 'life', 'bomb'] }
];

function getLevelConfig(levelNumber) {
    // Array es 0-indexed, levels son 1-indexed
    const index = Math.min(Math.max(levelNumber - 1, 0), Levels.length - 1);
    return Levels[index];
}
