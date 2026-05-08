class Inicio extends Phaser.Scene {

    constructor(){
        super("Inicio");
    }

    create(){

        let ancho = this.scale.width;
        let alto = this.scale.height;

        // ===== MUSIC =====
        // only plays in this scene
        this.menuMusic = this.sound.add("imusic", {
            loop: true,
            volume: 0.5
        });

        // prevents duplicate music if scene reloads
        if (!this.menuMusic.isPlaying) {
            this.menuMusic.play();
        }

        // Fondo con imagen
        let fondo = this.add.image(ancho/2, alto/2, "fondo_inicio");

        // Ajustar a pantalla
        fondo.setDisplaySize(ancho, alto);

        // brillo
        fondo.setAlpha(0.8);

        // TITLE IMAGE
        let titulo = this.add.image(ancho / 2, alto / 2 - 100, "title")
            .setOrigin(0.5)
            .setScale(0.6);

        // GLOW EFFECT
        let resplandor = titulo.postFX.addGlow(0xff66ff, 0, 0, false, 0.1, 15);

        this.tweens.add({
            targets: resplandor,
            outerStrength: 4,
            duration: 800,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // PULSE ANIMATION
        this.tweens.add({
            targets: titulo,
            scale: 0.65,
            duration: 900,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // Botón jugar
        let boton = this.add.image(ancho / 2, alto / 2, "play")
            .setOrigin(0.5)
            .setScale(0.3)
            .setInteractive();

        // RULES BUTTON
        let boton2 = this.add.image(ancho / 2, alto / 1.5, "rules")
            .setOrigin(0.5)
            .setScale(0.3)
            .setInteractive();

        // Hover
        boton.on("pointerover", () => boton.setScale(0.35));
        boton.on("pointerout", () => boton.setScale(0.3));

        boton2.on("pointerover", () => boton2.setScale(0.35));
        boton2.on("pointerout", () => boton2.setScale(0.3));

        // Iniciar juego
        boton.on("pointerdown", () => {

            // STOP MENU MUSIC
            this.menuMusic.stop();

            this.scene.start("Juego");
        });

        // Instrucciones
        boton2.on("pointerdown", () => {

            // STOP MENU MUSIC
            this.menuMusic.stop();

            this.scene.start("Instrucciones");
        });
    }
}