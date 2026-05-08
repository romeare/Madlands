class Instrucciones extends Phaser.Scene {
    constructor() {
        super("Instrucciones");
    }

    create() {
        let ancho = this.scale.width;
        let alto = this.scale.height;

        let background = this.add.image(ancho / 2, alto / 2, 'fondo_inicio');
        
        let escalaFondo = Math.max(ancho / background.width, alto / background.height);
        background.setScale(escalaFondo).setScrollFactor(0);

        // La escalamos para que ajuste bien a la pantalla
        let imagenReglas = this.add.image(ancho / 2, alto / 2, 'fondoReglas');
        
        // Ajustar escala para que quepa en la pantalla (ajusta el 0.8 según necesites)
        let escala = Math.min(ancho / imagenReglas.width, alto / imagenReglas.height) * 0.9;
        imagenReglas.setScale(escala);

        let boton = this.add.text(ancho - 80, alto - 40, "VOLVER", {
            fontSize: "24px",
            fill: "#ffffff",
            fontFamily: "Arial", // O la fuente que prefieras
            fontStyle: "bold",
            backgroundColor: "#80629A", // Usando el morado de tu paleta
            padding: { x: 15, y: 8 }           
        })
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true });

        boton.on("pointerover", () => boton.setStyle({ fill: "#FC6ED1" }));
        boton.on("pointerout", () => boton.setStyle({ fill: "#ffffff" }));

        boton.on("pointerdown", () => {
            this.scene.start("Inicio");


        botonVolver.on("pointerdown", () => {
            // Feedback visual simple al tocar
            botonVolver.setStyle({ backgroundColor: "#FC6ED1" });
            this.time.delayedCall(100, () => {
                this.scene.start("Inicio"); // O el nombre de tu escena de menú
            });
        });
        });
    }
}