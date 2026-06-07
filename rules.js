export const RULES = [

{
    name:"Controles Invertidos",
    apply(game){
        game.controlsInverted = true;
    }
},

{
    name:"Velocidade Extrema",
    apply(game){
        game.player.speed *= 1.8;
    }
},

{
    name:"Mundo Escuro",
    apply(game){
        game.darkMode = true;
    }
},

{
    name:"Ímã de Perigo",
    apply(game){
        game.enemySpeedMultiplier = 1.8;
    }
},

{
    name:"Pontos Dobrados",
    apply(game){
        game.scoreMultiplier = 2;
    }
},

{
    name:"Tamanho Gigante",
    apply(game){
        game.player.size = 40;
    }
}

];