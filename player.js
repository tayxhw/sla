export class Player {

    constructor(x,y){
        this.x = x;
        this.y = y;

        this.size = 20;
        this.speed = 250;
    }

    update(dt, keys, controlsInverted){

        let up = keys["ArrowUp"];
        let down = keys["ArrowDown"];
        let left = keys["ArrowLeft"];
        let right = keys["ArrowRight"];

        if(controlsInverted){
            [up,down] = [down,up];
            [left,right] = [right,left];
        }

        if(up) this.y -= this.speed * dt;
        if(down) this.y += this.speed * dt;
        if(left) this.x -= this.speed * dt;
        if(right) this.x += this.speed * dt;
    }

    draw(ctx){

        ctx.fillStyle="#00ff88";
        ctx.fillRect(
            this.x-this.size/2,
            this.y-this.size/2,
            this.size,
            this.size
        );
    }
}