const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const resources = {
    hero: new Image(),
    pipe: new Image()
};

resources.hero.src = 'assets/images/zelensky.png';
resources.pipe.src = 'assets/images/pipe-texture.png';

let pipePattern = null;

resources.pipe.onload = () => {
    pipePattern = ctx.createPattern(resources.pipe, 'repeat');
};

const config = {
    gravity: 0.25,
    jumpStrength: -6.5,
    gameSpeed: 3,
    pipeGap: 210,
    pipeWidth: 70,
    pipeInterval: 140
};

let frames = 0;
let score = 0;
let isRunning = false;

const hero = {
    x: 50,
    y: 150,
    w: 70,
    h: 70,
    velocity: 0,
    
    draw() {
        if (resources.hero.complete) {
            ctx.drawImage(resources.hero, this.x, this.y, this.w, this.h);
        } else {
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.roundRect(this.x, this.y, this.w, this.h, 10);
            ctx.fill();
        }
    },
    
    update() {
        this.velocity += config.gravity;
        this.y += this.velocity;
        
        if (this.y + this.h > canvas.height || this.y < 0) {
            triggerGameOver();
        }
    },
    
    jump() {
        this.velocity = config.jumpStrength;
    }
};

const pipes = [];

class Pipe {
    constructor() {
        this.x = canvas.width;
        this.width = config.pipeWidth;
        this.topHeight = Math.random() * (canvas.height - config.pipeGap - 100) + 50;
        this.passed = false;
    }
    
    draw() {
        if (pipePattern) {
            ctx.fillStyle = pipePattern;
            ctx.save();
            ctx.translate(this.x, 0); 
            ctx.fillRect(0, 0, this.width, this.topHeight);
            ctx.fillRect(0, this.topHeight + config.pipeGap, this.width, canvas.height);
            ctx.restore();
        } else {
            ctx.fillStyle = '#2c3e50';
            ctx.fillRect(this.x, 0, this.width, this.topHeight);
            ctx.fillRect(this.x, this.topHeight + config.pipeGap, this.width, canvas.height);
        }
        
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(this.x - 2, this.topHeight - 20, this.width + 4, 20);
        ctx.fillRect(this.x - 2, this.topHeight + config.pipeGap, this.width + 4, 20);
    }
    
    update() {
        this.x -= config.gameSpeed;
        
        if (
            hero.x < this.x + this.width &&
            hero.x + hero.w > this.x &&
            (hero.y < this.topHeight || hero.y + hero.h > this.topHeight + config.pipeGap)
        ) {
            triggerGameOver();
        }
        
        if (this.x + this.width < hero.x && !this.passed) {
            score++;
            updateScoreDisplay();
            this.passed = true;
        }
    }
}

function loop() {
    if (!isRunning) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (frames % config.pipeInterval === 0) {
        pipes.push(new Pipe());
    }
    
    for (let i = 0; i < pipes.length; i++) {
        pipes[i].update();
        pipes[i].draw();
        
        if (pipes[i].x + pipes[i].width < 0) {
            pipes.shift();
            i--;
        }
    }
    
    hero.update();
    hero.draw();
    
    frames++;
    requestAnimationFrame(loop);
}

function startGame() {
    hero.y = 150;
    hero.velocity = 0;
    pipes.length = 0;
    score = 0;
    frames = 0;
    isRunning = true;
    
    updateScoreDisplay();
    
    document.getElementById('startScreen').classList.add('hidden');
    document.getElementById('gameOverScreen').classList.add('hidden');
    
    loop();
}

function triggerGameOver() {
    isRunning = false;
    document.getElementById('finalScore').innerText = score;
    document.getElementById('gameOverScreen').classList.remove('hidden');
}

function updateScoreDisplay() {
    const scoreEl = document.querySelector('.score');
    if (scoreEl) scoreEl.innerText = score;
}

window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        if (isRunning) hero.jump();
        else startGame();
    }
});

window.addEventListener('mousedown', () => {
    if (isRunning) hero.jump();
    else startGame();
});

window.addEventListener('touchstart', (e) => {
    e.preventDefault();
    if (isRunning) hero.jump();
    else startGame();
}, { passive: false });

function resize() {
    if (window.innerWidth < 480) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    } else {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
    }
}
window.addEventListener('resize', resize);
resize();