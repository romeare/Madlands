class Juego extends Phaser.Scene {

    constructor() {
        super("Juego");
    }

    create() {

        let ancho = this.scale.width; // variables, importante
        let alto = this.scale.height;

        // musica fondo
        this.musica = this.sound.add("bgmusic", {
            loop: true,
            volume: 0.5
        });

        this.musica.play();

        // fondo

        this.add.image(ancho / 1.8, alto / 1.7, "fondo")
            .setScale(2.2, 2.4);

        // animaciones de dormouse, cheshire y march

        this.anims.create({
            key: "dormouseAttack",
            frames: this.anims.generateFrameNumbers("dormouse", {
                start: 0,
                end: 3
            }),
            frameRate: 3, 
            repeat: 0
        });

        this.anims.create({
            key: "marchAttack",
            frames: this.anims.generateFrameNumbers("march", {
                start: 0,
                end: 1
            }),
            frameRate: 2,
            repeat: 0
        });

        this.anims.create({
            key: "cheshireIdle",
            frames: this.anims.generateFrameNumbers("cheshire", {
                start: 0,
                end: 2
            }),
            frameRate: 4,
            repeat: -1
        });

        // ui panels

        this.add.rectangle(0, 0, 200, alto, 0x7468b6)
            .setOrigin(0);

        this.add.rectangle(150, 0, ancho, 80, 0x7468b6)
            .setOrigin(0);

        let titulo = this.add.image(ancho / 2, alto / 9, "title")
            .setOrigin(0.5)
            .setScale(0.6);

        // GAME STATE
        
        this.perdio = false;

        // SOLES

        this.solContador = 200;

        this.textoSol = this.add.text(20, 20, "♠︎ " + this.solContador, {
            fontSize: "30px",
            fill: "#d16b9f",
            fontStyle: "bold"
        });

        // SCORE

        this.puntos = 0;

        this.textoPuntos = this.add.text(1000, 20, "Puntos: 0", {
            fontSize: "30px",
            fill: "#ff6c9d",
            fontStyle: "bold"
        });

        // GRID

        this.gridX = 415;
        this.gridY = 130;
        this.gridWidth = 850;
        this.gridHeight = 650;

        this.filas = 5;
        this.columnas = 4;

        this.tamCeldaX = this.gridWidth / this.columnas;
        this.tamCeldaY = this.gridHeight / this.filas;

        this.grid = Array.from({ length: this.filas }, () =>
            Array(this.columnas).fill(null)
        );

        this.graphics = this.add.graphics();
        //this.dibujarGrid();

        // ARRAYS

        this.plantas = [];
        this.zombies = [];
        this.balas = [];
        this.soles = [];

        // UI

        this.plantaSeleccionada = null;
        this.crearUI();

        // INPUT

        this.input.on("pointerdown", (pointer) => {

            if (this.perdio) return;

            this.colocarPlanta(pointer.x, pointer.y);

        });

        // NATURAL SOLES

        this.time.addEvent({
            delay: 3500,
            loop: true,
            callback: () => {

                if (this.perdio) return;

                let x = Phaser.Math.Between(
                    this.gridX,
                    this.gridX + this.gridWidth
                );

                this.crearSol(x, this.gridY);

            }
        });

        // ZOMBIES

        this.zombieEvent = this.time.addEvent({
            delay: 5000,
            loop: true,
            callback: () => {

                if (this.perdio) return;

                if (this.puntos < 1500) {

                    this.crearZombie();

                } else {

                    this.crearZombie();
                    this.crearZombie();

                }
            }
        });
    }

    update() {

        if (this.perdio) return;

        this.zombies = this.zombies.filter(z => z.active);
        this.balas = this.balas.filter(b => b.active);
        this.soles = this.soles.filter(s => s.active);
        this.plantas = this.plantas.filter(p => p.active);

        // SOLES

        this.soles.forEach(sol => {

            if (sol.cayendo) {

                sol.y += sol.velocidad;

                if (sol.y >= sol.yFinal) {

                    sol.y = sol.yFinal;
                    sol.cayendo = false;

                }
            }
        });

        // ZOMBIES

        this.zombies.forEach(zombie => {

            zombie.x -= zombie.velocidad;

            let planta = this.plantas.find(p =>
                p.fila === zombie.fila &&
                p.x < zombie.x &&
                zombie.x - p.x < 80
            );

            if (planta) {

                zombie.x += zombie.velocidad;

                if (!zombie.atacando) {

                    zombie.atacando = true;

                    zombie.timer = this.time.addEvent({
                        delay: 2000,
                        loop: true,
                        callback: () => {

                            if (!planta.active) return;

                            planta.vida--;

                            if (planta.vida <= 0) {

                                this.grid[planta.fila][planta.col] = null;

                                planta.destroy();

                                zombie.atacando = false;

                                if (zombie.timer) {
                                    zombie.timer.remove();
                                }
                            }
                        }
                    });
                }

            } else {

                zombie.atacando = false;

            }

            if (zombie.x <= this.gridX) {

                this.gameOver();

            }
        });

        // BULLETS

        this.balas.forEach(bala => {

            bala.x += bala.velocidad;

        });

        // COLLISIONS

        this.balas.forEach((bala, i) => {

            this.zombies.forEach((zombie, j) => {

                if (
                    Phaser.Geom.Intersects.RectangleToRectangle(
                        bala.getBounds(),
                        zombie.getBounds()
                    )
                ) {

                    bala.destroy();
                    this.balas.splice(i, 1);

                    zombie.vida--;

                    if (zombie.vida <= 0) {

                        zombie.destroy();
                        this.zombies.splice(j, 1);

                        this.puntos += 100;

                        this.textoPuntos.setText(
                            "Puntos: " + this.puntos
                        );
                    }
                }
            });
        });
    }

    // UI

    crearUI() {

        // DORMOUSE

        let btn1 = this.add.image(
            100,
            200,
            "dormouse_icon"
        )
        .setDisplaySize(150, 200)
        .setInteractive();

        btn1.on("pointerdown", () => {

            this.plantaSeleccionada = "dormouse";

        });

        this.add.text(40, 310, "75 ♠︎", {
            fontSize: "22px",
            fill: "#ff6c9d"
        });

        // MARCH

        let btn2 = this.add.image(
            100,
            450,
            "march_icon"
        )
        .setDisplaySize(150, 200)
        .setInteractive();

        btn2.on("pointerdown", () => {

            this.plantaSeleccionada = "march";

        });

        this.add.text(35, 560, "150 ♠︎", {
            fontSize: "22px",
            fill: "#ff6c9d"
        });

        // CHESHIRE

        let btn3 = this.add.image(
            100,
            630,
            "cheshire_icon"
        )
        .setDisplaySize(100, 100)
        .setInteractive();

        btn3.on("pointerdown", () => {

            this.plantaSeleccionada = "cheshire";

        });

        this.add.text(40, 700, "50 ♠︎", {
            fontSize: "22px",
            fill: "#ff6c9d"
        });
    }

    actualizarSolUI() {

        this.textoSol.setText("♠︎ " + this.solContador);

    }

    dibujarGrid() {

        this.graphics.clear();

        this.graphics.lineStyle(2, 0xffffff, 0.3);

        for (let c = 0; c <= this.columnas; c++) {

            let x = this.gridX + c * this.tamCeldaX;

            this.graphics.moveTo(x, this.gridY);
            this.graphics.lineTo(x, this.gridY + this.gridHeight);

        }

        for (let f = 0; f <= this.filas; f++) {

            let y = this.gridY + f * this.tamCeldaY;

            this.graphics.moveTo(this.gridX, y);
            this.graphics.lineTo(this.gridX + this.gridWidth, y);

        }

        this.graphics.strokePath();
    }

    colocarPlanta(x, y) {

        if (!this.plantaSeleccionada) return;

        if (
            x < this.gridX ||
            x > this.gridX + this.gridWidth ||
            y < this.gridY ||
            y > this.gridY + this.gridHeight
        ) return;

        let col = Math.floor((x - this.gridX) / this.tamCeldaX);
        let fila = Math.floor((y - this.gridY) / this.tamCeldaY);

        if (this.grid[fila][col]) return;

        let costo = 0;

        if (this.plantaSeleccionada === "dormouse") costo = 75;
        if (this.plantaSeleccionada === "march") costo = 150;
        if (this.plantaSeleccionada === "cheshire") costo = 50;

        if (this.solContador < costo) return;

        this.solContador -= costo;

        this.actualizarSolUI();

        let px =
            this.gridX +
            col * this.tamCeldaX +
            this.tamCeldaX / 2;

        let py =
            this.gridY +
            fila * this.tamCeldaY +
            this.tamCeldaY / 2;

        let planta;

        if (this.plantaSeleccionada === "dormouse") {

            planta = this.add.sprite(px, py, "dormouse");
            planta.setDisplaySize(120, 120);

        }

        else if (this.plantaSeleccionada === "march") {

            planta = this.add.sprite(px, py, "march");
            planta.setDisplaySize(120, 120);

        }

        else if (this.plantaSeleccionada === "cheshire") {

            planta = this.add.sprite(px, py, "cheshire");
            planta.setDisplaySize(120, 120);

            planta.play("cheshireIdle");

        }

        planta.fila = fila;
        planta.col = col;
        planta.vida = 5;
        planta.tipo = this.plantaSeleccionada;

        this.grid[fila][col] = planta;

        this.plantas.push(planta);

        // CHESHIRE SOLES

        if (planta.tipo === "cheshire") {

            this.time.addEvent({
                delay: 3000,
                loop: true,
                callback: () => {

                    if (!this.perdio && planta.active) {

                        this.crearSol(
                            planta.x,
                            planta.y
                        );

                    }
                }
            });
        }

        // DORMOUSE SHOOT

        if (planta.tipo === "dormouse") {

            this.time.addEvent({
                delay: 1000,
                loop: true,
                callback: () => {

                    if (
                        planta.active &&
                        this.hayZombieEnFila(planta)
                    ) {

                        planta.play("dormouseAttack", true);

                        this.disparar(
                            planta.x + 30,
                            planta.y
                        );
                    }
                }
            });
        }

        // MARCH SHOOT

        if (planta.tipo === "march") {

            this.time.addEvent({
                delay: 1500,
                loop: true,
                callback: () => {

                    if (
                        planta.active &&
                        this.hayZombieEnFila(planta)
                    ) {

                        planta.play("marchAttack", true);

                        this.disparar(
                            planta.x + 20,
                            planta.y - 10
                        );

                        this.disparar(
                            planta.x + 20,
                            planta.y + 10
                        );
                    }
                }
            });
        }
    }

    hayZombieEnFila(planta) {

        return this.zombies.some(z =>
            z.fila === planta.fila &&
            z.x > planta.x
        );
    }

    // SHOOT

    disparar(x, y) {

        this.sound.play("shoot");

        let bala = this.add.image(
            x,
            y,
            "bala"
        );

        // BIGGER BULLETS
        bala.displayWidth = 30;
        bala.displayHeight = 30;

        bala.velocidad = 6;

        this.balas.push(bala);
    }

    // CREATE SUN

    crearSol(x, y) {

        let sol = this.add.image(x, y, "sol")
            .setInteractive();

        // BIGGER SUNS
        sol.displayWidth = 40;
        sol.displayHeight = 40;

        sol.velocidad = 0.5;

        sol.yFinal =
            y + Phaser.Math.Between(80, 150);

        sol.cayendo = true;

        sol.on("pointerdown", () => {

            this.solContador += 25;

            this.actualizarSolUI();

            sol.destroy();

        });

        this.time.delayedCall(8000, () => {

            if (sol.active) {

                sol.destroy();

            }
        });

        this.soles.push(sol);
    }

    // CREATE ZOMBIE

    crearZombie() {

        let fila =
            Phaser.Math.Between(
                0,
                this.filas - 1
            );

        let y =
            this.gridY +
            fila * this.tamCeldaY +
            this.tamCeldaY / 2;

        let zombie = this.add.image(
            this.scale.width,
            y,
            "zombie"
        );

        // BIGGER ZOMBIES
        zombie.displayWidth = 150;
        zombie.displayHeight = 150;

        zombie.fila = fila;
        zombie.vida = 5;

        if (this.puntos >= 1500) {

            zombie.velocidad = 2;

        }

        else {

            zombie.velocidad = 0.8;

        }

        this.zombies.push(zombie);
    }

    // GAME OVER

    gameOver() {
   
    this.physics.pause();
    this.cameras.main.shake(300, 0.01);
    let ancho = this.scale.width;
    let alto = this.scale.height;

  
    let panel = this.add.graphics();
    panel.fillStyle(0x80629A, 0.7); 
    panel.fillRoundedRect(ancho * 0.1, alto * 0.2, ancho * 0.8, alto * 0.6, 20);
    panel.setDepth(100);

    let textoDerrota = this.add.text(ancho / 2, alto * 0.4, "¡FIN DEL JUEGO!", {
        fontSize: "50px",
        fill: "#ff54bd",
        fontStyle: "bold",
        fontFamily: "Arial"
    }).setOrigin(0.5).setDepth(101);

    let subTexto = this.add.text(ancho / 2, alto * 0.5, "Los enemigos llegaron a Wonderland..", {
        fontSize: "24px",
        fill: "#EA98E4", 
        fontFamily: "Arial"
    }).setOrigin(0.5).setDepth(101);

    let botonReiniciar = this.add.text(ancho / 2, alto * 0.65, "REINTENTAR", {
        fontSize: "32px",
        fill: "#ffffff",
        backgroundColor: "#FC6ED1", 
        padding: { x: 20, y: 10 }
    })
    .setOrigin(0.5)
    .setDepth(101)
    .setInteractive({ useHandCursor: true });


    botonReiniciar.on("pointerdown", () => {
        this.cameras.main.fade(300, 0, 0, 0);
        this.cameras.main.on('camerafadeoutcomplete', () => {
            this.scene.restart(); 
        });
    });
}
}