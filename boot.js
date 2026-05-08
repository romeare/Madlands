class Boot extends Phaser.Scene {

    constructor(){
        super("Boot");
    }

    preload(){

        this.load.image("title", "title.png");
        this.load.image("play", "play.png");
        this.load.image("rules", "rules.png");
        this.load.spritesheet("rabbit", "logo.png", {frameWidth: 144, frameHeight: 144});


    }

    create(){
        this.scene.start("Carga");
    }
}