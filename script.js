// Configuration du jeu
const GRID_SIZE = 20; // Taille de la grille 20x20
const CELL_SIZE = 20; // Taille de chaque cellule en pixels
const INITIAL_SPEED = 150; // Vitesse initiale en millisecondes
const MIN_SPEED = 80; // Vitesse minimale (vitesse maximale atteignable)
const POINTS_PER_FOOD = 10; // Points gagnés par nourriture
const LEVEL_UP_SCORE = 50; // Points nécessaires pour monter de niveau

class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.setCanvasSize();
        
        // État du jeu
        this.snake = [{ x: 10, y: 10 }];
        this.direction = { x: 1, y: 0 };
        this.nextDirection = { x: 1, y: 0 };
        this.food = null;
        this.score = 0;
        this.level = 1;
        this.highScore = this.loadHighScore();
        this.gameRunning = false;
        this.gamePaused = false;
        this.gameLoopId = null;
        this.speed = INITIAL_SPEED;
        
        // Éléments UI
        this.scoreElement = document.getElementById('score');
        this.highScoreElement = document.getElementById('highScore');
        this.levelElement = document.getElementById('level');
        this.startMenu = document.getElementById('startMenu');
        this.gameOverMenu = document.getElementById('gameOverMenu');
        this.pauseIndicator = document.getElementById('pauseIndicator');
        this.finalScoreElement = document.getElementById('finalScore');
        this.finalLevelElement = document.getElementById('finalLevel');
        
        // Boutons
        document.getElementById('startButton').addEventListener('click', () => this.startGame());
        document.getElementById('restartButton').addEventListener('click', () => this.restartGame());
        document.getElementById('restartButtonMenu').addEventListener('click', () => this.restartGame());
        document.getElementById('pauseButton').addEventListener('click', () => this.togglePause());
        
        // Contrôles clavier
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        // Gestion du redimensionnement
        window.addEventListener('resize', () => this.setCanvasSize());
        
        this.updateUI();
        this.generateFood();
        this.draw();
    }
    
    setCanvasSize() {
        // Ajuster la taille du canvas en fonction de l'écran
        const maxWidth = Math.min(600, window.innerWidth - 60);
        const size = Math.floor(maxWidth / GRID_SIZE) * GRID_SIZE;
        this.canvas.width = size;
        this.canvas.height = size;
    }
    
    startGame() {
        this.gameRunning = true;
        this.gamePaused = false;
        this.startMenu.classList.add('hidden');
        this.gameOverMenu.classList.add('hidden');
        this.pauseIndicator.classList.add('hidden');
        this.gameLoop();
    }
    
    restartGame() {
        this.snake = [{ x: Math.floor(GRID_SIZE / 2), y: Math.floor(GRID_SIZE / 2) }];
        this.direction = { x: 1, y: 0 };
        this.nextDirection = { x: 1, y: 0 };
        this.score = 0;
        this.level = 1;
        this.speed = INITIAL_SPEED;
        this.gameRunning = false;
        this.gamePaused = false;
        this.generateFood();
        this.updateUI();
        this.draw();
        this.startGame();
    }
    
    togglePause() {
        if (!this.gameRunning) return;
        
        this.gamePaused = !this.gamePaused;
        
        if (this.gamePaused) {
            this.pauseIndicator.classList.remove('hidden');
            clearTimeout(this.gameLoopId);
        } else {
            this.pauseIndicator.classList.add('hidden');
            this.gameLoop();
        }
    }
    
    handleKeyPress(e) {
        if (e.key === ' ') {
            e.preventDefault();
            this.togglePause();
            return;
        }
        
        if (this.gamePaused) return;
        
        const keyMap = {
            'ArrowUp': { x: 0, y: -1 },
            'ArrowDown': { x: 0, y: 1 },
            'ArrowLeft': { x: -1, y: 0 },
            'ArrowRight': { x: 1, y: 0 }
        };
        
        if (keyMap[e.key]) {
            // Empêcher le mouvement inverse
            const newDirection = keyMap[e.key];
            if (this.direction.x !== -newDirection.x || this.direction.y !== -newDirection.y) {
                this.nextDirection = newDirection;
            }
        }
    }
    
    gameLoop() {
        if (!this.gameRunning || this.gamePaused) return;
        
        this.update();
        this.draw();
        
        this.gameLoopId = setTimeout(() => {
            this.gameLoop();
        }, this.speed);
    }
    
    update() {
        // Mettre à jour la direction
        this.direction = { ...this.nextDirection };
        
        // Calculer la nouvelle position de la tête
        const head = { ...this.snake[0] };
        head.x += this.direction.x;
        head.y += this.direction.y;
        
        // Vérifier les collisions avec les murs
        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
            this.gameOver();
            return;
        }
        
        // Vérifier les collisions avec le corps (exclure la queue qui va se déplacer)
        // On vérifie tous les segments sauf le dernier (queue) qui va bouger
        for (let i = 0; i < this.snake.length - 1; i++) {
            const segment = this.snake[i];
            if (head.x === segment.x && head.y === segment.y) {
                this.gameOver();
                return;
            }
        }
        
        this.snake.unshift(head);
        
        // Vérifier si le snake mange la nourriture
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score += POINTS_PER_FOOD;
            this.updateLevel();
            this.updateSpeed();
            this.generateFood();
            this.updateUI();
            // Le snake grandit (on ne retire pas la queue)
        } else {
            // Retirer la queue si pas de nourriture mangée
            this.snake.pop();
        }
    }
    
    generateFood() {
        let newFood;
        do {
            newFood = {
                x: Math.floor(Math.random() * GRID_SIZE),
                y: Math.floor(Math.random() * GRID_SIZE)
            };
        } while (this.snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
        
        this.food = newFood;
    }
    
    updateLevel() {
        const newLevel = Math.floor(this.score / LEVEL_UP_SCORE) + 1;
        if (newLevel > this.level) {
            this.level = newLevel;
        }
    }
    
    updateSpeed() {
        // Réduire la vitesse (intervalle) à mesure que le niveau augmente
        // Vitesse = INITIAL_SPEED - (niveau - 1) * réduction
        const speedReduction = (this.level - 1) * 5;
        this.speed = Math.max(MIN_SPEED, INITIAL_SPEED - speedReduction);
    }
    
    updateUI() {
        this.scoreElement.textContent = this.score;
        this.levelElement.textContent = this.level;
        this.highScoreElement.textContent = this.highScore;
    }
    
    gameOver() {
        this.gameRunning = false;
        clearTimeout(this.gameLoopId);
        
        // Mettre à jour le meilleur score
        if (this.score > this.highScore) {
            this.highScore = this.score;
            this.saveHighScore(this.highScore);
        }
        
        // Afficher l'écran de game over
        this.finalScoreElement.textContent = this.score;
        this.finalLevelElement.textContent = this.level;
        this.gameOverMenu.classList.remove('hidden');
        this.updateUI();
    }
    
    draw() {
        // Effacer le canvas
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        const cellWidth = this.canvas.width / GRID_SIZE;
        const cellHeight = this.canvas.height / GRID_SIZE;
        
        // Dessiner la grille
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        this.ctx.lineWidth = 1;
        for (let i = 0; i <= GRID_SIZE; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(i * cellWidth, 0);
            this.ctx.lineTo(i * cellWidth, this.canvas.height);
            this.ctx.stroke();
            
            this.ctx.beginPath();
            this.ctx.moveTo(0, i * cellHeight);
            this.ctx.lineTo(this.canvas.width, i * cellHeight);
            this.ctx.stroke();
        }
        
        // Dessiner la nourriture
        if (this.food) {
            const gradient = this.ctx.createRadialGradient(
                this.food.x * cellWidth + cellWidth / 2,
                this.food.y * cellHeight + cellHeight / 2,
                0,
                this.food.x * cellWidth + cellWidth / 2,
                this.food.y * cellHeight + cellHeight / 2,
                cellWidth / 2
            );
            gradient.addColorStop(0, '#ff6b6b');
            gradient.addColorStop(1, '#ee5a52');
            
            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(
                this.food.x * cellWidth + cellWidth / 2,
                this.food.y * cellHeight + cellHeight / 2,
                cellWidth / 2 - 2,
                0,
                Math.PI * 2
            );
            this.ctx.fill();
            
            // Brillance sur la nourriture
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            this.ctx.beginPath();
            this.ctx.arc(
                this.food.x * cellWidth + cellWidth / 2 - 3,
                this.food.y * cellHeight + cellHeight / 2 - 3,
                cellWidth / 6,
                0,
                Math.PI * 2
            );
            this.ctx.fill();
        }
        
        // Dessiner le snake
        this.snake.forEach((segment, index) => {
            const x = segment.x * cellWidth;
            const y = segment.y * cellHeight;
            
            // Créer un gradient pour chaque segment
            const segmentGradient = this.ctx.createLinearGradient(
                x, y,
                x + cellWidth, y + cellHeight
            );
            
            if (index === 0) {
                // Tête avec gradient plus lumineux
                segmentGradient.addColorStop(0, '#51cf66');
                segmentGradient.addColorStop(1, '#40c057');
            } else {
                // Corps avec gradient
                const intensity = 1 - (index / this.snake.length) * 0.3;
                segmentGradient.addColorStop(0, `rgba(81, 207, 102, ${intensity})`);
                segmentGradient.addColorStop(1, `rgba(64, 192, 87, ${intensity})`);
            }
            
            this.ctx.fillStyle = segmentGradient;
            this.ctx.fillRect(x + 1, y + 1, cellWidth - 2, cellHeight - 2);
            
            // Bordure avec ombre
            this.ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
            this.ctx.lineWidth = 1;
            this.ctx.strokeRect(x + 1, y + 1, cellWidth - 2, cellHeight - 2);
            
            // Brillance sur la tête
            if (index === 0) {
                this.ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
                this.ctx.beginPath();
                this.ctx.arc(
                    x + cellWidth * 0.3,
                    y + cellHeight * 0.3,
                    cellWidth * 0.15,
                    0,
                    Math.PI * 2
                );
                this.ctx.fill();
            }
        });
    }
    
    loadHighScore() {
        const saved = localStorage.getItem('snakeHighScore');
        return saved ? parseInt(saved, 10) : 0;
    }
    
    saveHighScore(score) {
        localStorage.setItem('snakeHighScore', score.toString());
    }
}

// Initialiser le jeu quand la page est chargée
window.addEventListener('DOMContentLoaded', () => {
    new Game();
});

