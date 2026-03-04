import {WelcomeScene} from "./SCENES/iniciar.js";
import {GameScene} from "./SCENES/game.js";

// configurações do jogo
const config = {
    type: Phaser.AUTO, // escolhe, automaticamente, a melhor renderização
    width: 1000, // largura do jogo
    height: 600, // altura do jogo
        scale: {
        autoCenter: Phaser.Scale.CENTER_BOTH // centraliza o jogo na tela
    },
    physics: { // física do jogo
        default: "arcade", // configurações específicas para o sistema de física 'arcade'
        arcade: {
            gravity: { y: 350 }, // define a gravidade no eixo y como 350
            debug: false// não visualisar as informações de depuração (debug) relacionadas à física do jogo
        }
    },
    scene: [WelcomeScene, GameScene] // cenas carregadas em ordem
};

export default config // exporta as configurações definidas na main

const game = new Phaser.Game(config); // cria o jogo com as configurações definidas