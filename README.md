# 🎮 Jogo Ligia Mendes

Um jogo 2D desenvolvido com **Phaser 3** onde o jogador controla um personagem para coletar moedas em plataformas flutuantes.

## 📋 Descrição

Jogo plataformador simples onde você controla um personagem que deve se mover entre plataformas e coletar moedas. O objetivo é coletar moedas.

## 🛠️ Tecnologias Utilizadas

- **Phaser 3.55.2** - Framework para desenvolvimento de jogos
- **JavaScript (ES6+)** - Linguagem de programação
- **HTML5** - Estrutura da página

## 📁 Estrutura do Projeto

```
exc sem4/
├── index.html          # Arquivo principal HTML
├── main.js             # Configuração do jogo e inicialização
├── README.md           # Este arquivo
├── SCENES/
│   ├── iniciar.js      # Cena de boas-vindas/menu
│   └── game.js         # Cena principal do jogo
└── ASSETS/
    ├── fundo.png       # Imagem de fundo
    ├── boneco.png      # Sprite do personagem (spritesheet)
    ├── moeda.png       # Sprite da moeda
    ├── deck.png        # Sprite das plataformas
    └── play.png        # Botão de iniciar
```

## 🎮 Controles

| Tecla | Ação |
|-------|------|
| **Seta Esquerda** | Mover para a esquerda |
| **Seta Direita** | Mover para a direita |
| **Seta Acima** | Pular |
| **Mouse/Clique** | Iniciar o jogo (na tela de menu) |

## 🎯 Objetivo do Jogo

- Coletar **moedas** para vencer
- Navegar pelas 3 plataformas flutuantes
- Cada moeda coletada adiciona 1 ponto ao placar

## 🚀 Como Executar

### Requisitos
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Servidor local (opcional, recomendado para evitar problemas CORS)

### Opção 1: Arquivo Local
1. Abra o arquivo `index.html` diretamente no navegador


Acesse: `http://localhost:8000`

## 🎨 Características

- ✅ Menu de início com botão interativo
- ✅ Movimento suave do personagem
- ✅ Gravidade e física de plataforma
- ✅ Animações do personagem (andando/parado)
- ✅ Sistema de pontuação
- ✅ Colisão com plataformas
- ✅ Coleta de moedas com respawn aleatório

## 📝 Notas Técnicas

### Configuração do Jogo
- **Resolução**: 800x600 pixels
- **Modo de escala**: FIT (não distorce em outras telas)
- **Sistema de física**: Arcade
- **Gravidade**: 350 pixels/s²

### Plataformas
- **Quantidade**: 3 plataformas estáticas
- **Posições**:
  - Plataforma 1: (200, 370)
  - Plataforma 2: (880, 360)
  - Plataforma 3: (500, 300)

### Personagem
- **Sprite**: 512x512 pixels (spritesheet)
- **Scale**: 0.25
- **Velocidade**: 200 pixels/s (movimento horizontal)
- **Força do pulo**: 300 pixels/s (vertical)

## 🐛 Debug

Para visualizar as hitboxes e informações de física, altere em `main.js`:
```javascript
debug: true  // Ativar visualização de debug
```

## 📞 Informações

**Desenvolvido para**: Exercício Semana 4 - MOD 1
**Disciplina**: Computação
**Autoria** Ligia Mendes

---


