import config from "../main.js"; // importa as configurações definidas na main

export class WelcomeScene extends Phaser.Scene { // cria uma cena chamada WelcomeScene

    alturaJogo = config.height; // define a altura do jogo
    larguraJogo = config.width; // define a largura do jogo

    constructor() {
        super("WelcomeScene"); // registra o nome da cena
    }

    preload() {
        this.load.image("fundo", "ASSETS/fundo.png"); // carrega a imagem de fundo da tela de inicio
        this.load.image("play", "ASSETS/play.png"); // carrega o botão de start do jogo
    }

    create() {
        this.add.image(this.larguraJogo/2, this.alturaJogo/2, "fundo").setOrigin(0.5, 0.5).setDisplaySize(this.larguraJogo, this.alturaJogo); // corrigido: alterado para centralizar (larguraJogo/2, alturaJogo/2), setOrigin(0.5, 0.5) e preencher a tela com setDisplaySize(larguraJogo, alturaJogo)
       
        
        this.botaoJogar = this.add.image(this.larguraJogo/2, this.alturaJogo/2 , "play").setScale(0.3).setInteractive(); // adiciona um botão de start, diminui seu tamanho e a torna interativa

        this.botaoJogar.on("pointerdown", () => {
            this.scene.start("GameScene"); // quando se clica na imagem a cena muda para "GameScene"
        });
    }

    update() {

    }
}
