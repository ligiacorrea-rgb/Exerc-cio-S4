import config from "../main.js"; // importa as configurações definidas na main

export class GameScene extends Phaser.Scene { // cria uma cena chamada GameScene

    alturaJogo = config.height;// define a altura do jogo
    larguraJogo = config.width; // define a largura do jogo

    constructor() {
        super("GameScene"); // registra o nome da cena
    }

    preload() {
        
        this.load.image("fundo", "ASSETS/fundo.png"); // carrega a imagem de fundo do jogo
        this.load.image("moeda", "ASSETS/moeda.png"); // carrega imagem da moeda
        this.load.image("plataforma", "ASSETS/deck.png"); // carrega a imagem das plataformas
        this.load.spritesheet("personagem", "ASSETS/boneco.png", { frameWidth: 512, frameHeight: 512 }); // carrega a spritesheet da personagem para a direita
    }

    create() {


        this.add.image(this.larguraJogo/2, this.alturaJogo/2, 'fundo').setDisplaySize(this.larguraJogo, this.alturaJogo); // Adiciona a imagem de fundo e ajusta seu tamanho para preencher toda a tela do jogo

        this.cursors = this.input.keyboard.createCursorKeys(); // acessa as setas do teclado e atribui suas propriedades

        // Personagem parado
        this.boneco = this.physics.add.sprite(512, 128, 'personagem').setScale(0.25); // Redimensiona o personagem
        this.boneco.body.setSize(280, 400).setOffset(106, 62); // Ajusta a hitbox
        this.boneco.setCollideWorldBounds(true); // Adiciona bordas ao mundo para o personagem

        // Adiciona a moeda
        this.moeda = this.physics.add.image(300, 450, 'moeda').setScale(0.1); // Redimensiona a moeda
        this.moeda.body.setSize(400, 400); // Ajusta a hitbox
        this.moeda.setCollideWorldBounds(true); // Adiciona bordas ao mundo para a moeda
        

        // Cria a animação do personagem andando
        this.anims.create({
            key: 'andando', // Nome da animação
            frames: this.anims.generateFrameNumbers('personagem', { start: 0, end: 4 }), // Usa os mesmos frames de 0 a 7 para a animação de movimento
            frameRate: 4, // Velocidade da animação (4 frames por segundo, mais lento que o parado)
            repeat: -1 // A animação se repete continuamente enquanto o personagem estiver andando
        });

        // Cria a animação do personagem parado
        this.anims.create({
            key: 'parado', // Nome da animação
            frames: this.anims.generateFrameNumbers('personagem', { start: 0, end: 7 }), // Usa os mesmos frames para a animação de pulo
            frameRate: 1, // Velocidade da animação (1 frames por segundo)
            repeat: 0 // A animação só acontece uma vez e não se repete
        });




        // Inicializa a pontuação do jogador no início do jogo
        this.pontuacao = 0;

        // Detecta a colisão entre o personagem e a moeda
        this.physics.add.overlap(this.boneco, this.moeda, () => {
            // Torna a moeda invisível ao ser coletada
            this.moeda.setVisible(false);

            // Define uma nova posição X aleatória para a moeda, dentro dos limites da tela
            var novaPosicaoMoeda_X = Phaser.Math.RND.between(50, 900);

            // Move a moeda para a nova posição na tela (sempre na altura Y = 100)
            this.moeda.setPosition(novaPosicaoMoeda_X, 100);

            // Incrementa a pontuação do jogador ao coletar a moeda
            this.pontuacao += 1;

            // Atualiza o placar exibido na tela com a nova pontuação
            this.placar.setText('Moedas: ' + this.pontuacao);

            // Torna a moeda visível novamente para que possa ser coletada outra vez
            this.moeda.setVisible(true);

            this.physics.world.setBounds(0, 0, this.larguraJogo, this.alturaJogo); // Define os limites do mundo para a física, garantindo que o personagem e a moeda não saiam da tela
       

        });


        // Cria um grupo de plataformas estáticas (não sofrem influência da física)
        this.plataformas = this.physics.add.staticGroup();

        // Cria a primeira plataforma na posição (200, 370)
        let plat1 = this.plataformas.create(200, 370, 'plataforma').setScale(0.2).refreshBody();
        plat1.body.setSize(130, 45, true); // Ajusta a hitbox da plataforma para colisões mais precisas

        // Cria a segunda plataforma na posição (880, 360)
        let plat2 = this.plataformas.create(880, 360, 'plataforma').setScale(0.2).refreshBody();
        plat2.body.setSize(130, 45, true); // Ajusta a hitbox da plataforma para colisões mais precisas

        // Cria a terceira plataforma na posição (500, 300)
        let plat3 = this.plataformas.create(500, 300, 'plataforma').setScale(0.2).refreshBody();
        plat3.body.setSize(130, 45, true); // Ajusta a hitbox da plataforma para colisões mais precisas

        // Adiciona colisão entre o personagem e as plataformas para evitar que ele atravesse
        this.physics.add.collider(this.boneco, this.plataformas);

        // Adiciona colisão entre a moeda e as plataformas para evitar que ela atravesse
        this.physics.add.collider(this.moeda, this.plataformas);

        // Adiciona um placar no canto superior esquerdo da tela para exibir a quantidade de moedas coletadas
        this.placar = this.add.text(30, 30, 'Moedas: ' + this.pontuacao, { fontSize: '50px', fill: '#ede905' });
    }

    update() {
        // Controles do personagem

        // Movimentação para a esquerda
        if (this.cursors.left.isDown) {
            this.boneco.setVelocityX(-300); // Move o personagem para a esquerda
            this.boneco.setFlipX(true); // Inverte a sprite para a esquerda

            // Se a animação 'andando' não estiver ativa, inicia a animação de caminhada
            if (this.boneco.anims.currentAnim?.key !== 'andando') {
                this.boneco.play('andando');
            }

            // Movimentação para a direita
        } else if (this.cursors.right.isDown) {
            this.boneco.setVelocityX(300); // Move o personagem para a direita
            this.boneco.setFlipX(false); // Mantém a sprite voltada para a direita

            // Se a animação 'andando' não estiver ativa, inicia a animação de caminhada
            if (this.boneco.anims.currentAnim?.key !== 'andando') {
                this.boneco.play('andando');
            }

            // Se nenhuma tecla de movimento horizontal estiver pressionada
        } else {
            this.boneco.setVelocityX(0); // Personagem para de se mover

            // Se a animação 'parado' não estiver ativa, inicia a animação de inatividade
            if (this.boneco.anims.currentAnim?.key !== 'parado') {
                this.boneco.play('parado');
            }
        }

        // Pulo do personagem
        if (this.cursors.up.isDown) {
            // Se o jogador pressionar a tecla para cima, aplica uma velocidade vertical negativa
            this.boneco.setVelocityY(-300); // Define a força do pulo

        
        }

            // Aplicação da gravidade
            this.boneco.setGravityY(350); // Define uma gravidade para o personagem
        }
    }

