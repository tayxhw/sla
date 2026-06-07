import {Player} from "./player.js";
import {RULES} from "./rules.js";
import {beep} from "./audio.js";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const menu = document.getElementById("menu");
const startBtn = document.getElementById("startBtn");

let game;

startBtn.onclick = () => {

    menu.style.display = "none";
    canvas.style.display = "block";

    game = new Game();
    requestAnimationFrame(loop);
};

class Game {

    constructor(){

        this.player = new Player(
            canvas.width/2,
            canvas.height/2
        );

        this.keys = {};

        this.score = 0;
        this.timeAlive = 0;

        this.enemySpawnTimer = 0;

        this.controlsInverted = false;
        this.darkMode = false;
        this.enemySpeedMultiplier = 1;
        this.scoreMultiplier = 1;

        this.currentRule = "";

        this.ruleTimer = 15;

        this.gameOver = false;

        this.enemies = [];
        this.collectibles = [];

        window.addEventListener("keydown",e=>{
            this.keys[e.key]=true;
        });

        window.addEventListener("keyup",e=>{
            this.keys[e.key]=false;
        });

        this.spawnReward();
    }

    resetRules(){

        this.controlsInverted = false;
        this.darkMode = false;
        this.enemySpeedMultiplier = 1;
        this.scoreMultiplier = 1;

        this.player.speed = 250;
        this.player.size = 20;
    }

    applyRandomRule(){

        this.resetRules();

        const rule =
            RULES[Math.floor(Math.random()*RULES.length)];

        rule.apply(this);

        this.currentRule = rule.name;

        beep(800,0.2);
    }

    spawnEnemy(){

        this.enemies.push({

            x:Math.random()*canvas.width,
            y:-20,

            size:20,

            speed:100 + this.timeAlive*2
        });
    }

    spawnReward(){

        this.collectibles.push({

            x:Math.random()*canvas.width,
            y:Math.random()*canvas.height,

            size:12
        });
    }

    update(dt){

        if(this.gameOver) return;

        this.timeAlive += dt;

        this.score += dt * 10 * this.scoreMultiplier;

        this.ruleTimer -= dt;

        if(this.ruleTimer <= 0){

            this.ruleTimer = 15;

            this.applyRandomRule();
        }

        this.enemySpawnTimer += dt;

        if(this.enemySpawnTimer > 1.5){

            this.enemySpawnTimer = 0;

            this.spawnEnemy();
        }

        this.player.update(
            dt,
            this.keys,
            this.controlsInverted
        );

        this.player.x = Math.max(
            0,
            Math.min(canvas.width,this.player.x)
        );

        this.player.y = Math.max(
            0,
            Math.min(canvas.height,this.player.y)
        );

        for(let enemy of this.enemies){

            let dx = this.player.x - enemy.x;
            let dy = this.player.y - enemy.y;

            let dist = Math.hypot(dx,dy);

            enemy.x +=
                (dx/dist) *
                enemy.speed *
                this.enemySpeedMultiplier *
                dt;

            enemy.y +=
                (dy/dist) *
                enemy.speed *
                this.enemySpeedMultiplier *
                dt;

            if(dist < enemy.size + this.player.size){

                beep(100,0.4);

                this.gameOver = true;
            }
        }

        for(let i=this.collectibles.length-1;i>=0;i--){

            let c = this.collectibles[i];

            let dist = Math.hypot(
                this.player.x-c.x,
                this.player.y-c.y
            );

            if(dist < 25){

                this.score += 100;

                beep(1200,0.08);

                this.collectibles.splice(i,1);

                this.spawnReward();

                if(Math.random() < 0.3){

                    this.spawnEnemy();
                }
            }
        }
    }

    draw(){

        ctx.fillStyle =
            this.darkMode ? "#050505" : "#181818";

        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        this.player.draw(ctx);

        ctx.fillStyle="#ff4444";

        for(let enemy of this.enemies){

            ctx.beginPath();

            ctx.arc(
                enemy.x,
                enemy.y,
                enemy.size,
                0,
                Math.PI*2
            );

            ctx.fill();
        }

        ctx.fillStyle="#ffd700";

        for(let c of this.collectibles){

            ctx.fillRect(
                c.x-c.size/2,
                c.y-c.size/2,
                c.size,
                c.size
            );
        }

        ctx.fillStyle="white";
        ctx.font="20px Arial";

        ctx.fillText(
            "Score: "+Math.floor(this.score),
            20,
            30
        );

        ctx.fillText(
            "Tempo: "+Math.floor(this.timeAlive),
            20,
            60
        );

        ctx.fillText(
            "Mudança em: "+
            Math.ceil(this.ruleTimer),
            20,
            90
        );

        if(this.currentRule){

            ctx.fillStyle="#00ffff";

            ctx.fillText(
                this.currentRule,
                canvas.width-250,
                30
            );
        }

        if(this.gameOver){

            ctx.fillStyle="rgba(0,0,0,0.7)";
            ctx.fillRect(
                0,
                0,
                canvas.width,
                canvas.height
            );

            ctx.fillStyle="white";
            ctx.textAlign="center";

            ctx.font="50px Arial";
            ctx.fillText(
                "GAME OVER",
                canvas.width/2,
                canvas.height/2-40
            );

            ctx.font="30px Arial";

            ctx.fillText(
                "Score: "+
                Math.floor(this.score),
                canvas.width/2,
                canvas.height/2+20
            );

            ctx.font="20px Arial";

            ctx.fillText(
                "Recarregue a página para jogar novamente",
                canvas.width/2,
                canvas.height/2+70
            );
        }
    }
}

let last = 0;

function loop(timestamp){

    if(!game) return;

    let dt = (timestamp-last)/1000;

    last = timestamp;

    game.update(dt);
    game.draw();

    requestAnimationFrame(loop);
}