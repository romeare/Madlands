class Carga extends Phaser.Scene {

    constructor(){
        super("Carga");
    }

    preload(){

        let ancho = this.scale.width;
        let alto = this.scale.height;

        this.anims.create({
            key: "rabbitRun",
            frames: this.anims.generateFrameNumbers("rabbit", {
                start: 0, end: 3}),
            frameRate: 36,
            repeat: -1
        });
        
        // animacion de conejo creacion
        const rabbit = this.add.sprite(
            ancho / 2,
            alto / 3.2,
            "rabbit"
        );
        
        rabbit.setScale(1);
        
        // animacion
        rabbit.play("rabbitRun");

        // Texto
        let texto = this.add.text(ancho/2, alto/2 - 60, "Cargando...", {
            fontSize: "30px",
            fontStyle: "bold",
            fill: "#ff79de",
            fontFamily: "Arial"
        }).setOrigin(0.5);

          // Barra fondo
        let barraFondo = this.add.rectangle(ancho/2, alto/2, 300, 30, 0x79f8ff, 0.3);
        
        // Barra progreso
        let barra = this.add.rectangle(ancho/2 - 150, alto/2, 0, 30, 0xff79de).setOrigin(0, 0.5);

        let resplandor = barra.postFX.addGlow(0x79f8ff, 2, 0, false, 0.1, 15);
        this.tweens.add({
            targets: resplandor,
            outerStrength: 6,
            duration: 500, 
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });



        this.load.on("progress", (value) => {
            barra.width = 300 * value;
        });

        // Assets del juego
        this.load.image("fondo", "fondo.png");
        this.load.image("dormouse_icon", "dormouse_hd.png");
        this.load.image("march_icon", "march_hd.png");
        this.load.image("cheshire_icon", "cheshire_icon.png");
        this.load.image("zombie", "zombie.png");
        this.load.image("bala", "bala.png");
        this.load.image("sol", "sol.png");
        this.load.image("fondo_inicio", "fondete.png");

        // MUSIC
        this.load.audio("bgmusic", "bgmusic.mp3");
        this.load.audio("imusic", "imusic.mp3");
        this.load.audio("shoot", "shoot.mp3");

        this.load.spritesheet("dormouse", "dormouse_sprite.png", {frameWidth: 122, frameHeight: 173});
        this.load.spritesheet("march", "march_sprite.png", {frameWidth: 120, frameHeight: 180});
        this.load.spritesheet("cheshire", "cheshire_sprite.png", {frameWidth: 120, frameHeight: 180});

        this.load.image('fondoReglas', 'reglas.png');

        // Simular carga
        for(let i = 0; i < 400; i++){
            this.load.image("fake" + i, "planta.png");
        }
        // Nos ayuda a que la barra no carga instantaneamente
        // Nos da mas tiempo de mostrar animaciones/logo
    }

    create(){
        this.time.delayedCall(500, () => {
            this.scene.start("Inicio");
        });
    }
}