const config = {
    type: Phaser.AUTO,
    width: window.innerWidth,
    height: window.innerHeight,

    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    
    physics: {
        default: 'arcade',
        arcade: {
            debug: true
        }
    },

    scene: [Boot, Carga, Inicio, Instrucciones, Juego]
};

window.onload = function(){ // Funciona como un evento 
    new Phaser.Game(config); //Cuando la pagina termine de cagar completamente inicia el juego, aranca phaser y carga el sistema de escenas
}