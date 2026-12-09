# Cartinha Digital para Maria Clara 💌

Uma cartinha digital interativa feita com **HTML, CSS e JavaScript** para parabenizar a Maria Clara pela conclusão do ensino médio e desejar tudo de bom nessa nova fase da vida.

🔗 **Repositório:** https://github.com/eliasfmelo/parabenizacoes

🌐 **Ver online (GitHub Pages):** https://eliasfmelo.github.io/parabenizacoes/

## O que ela faz

- Começa com um **minijogo**: uma menina anda pelo jardim (toque na tela ou setas/WASD) e colhe 7 flores enfileiradas para montar um buquê 💐. Cada flor revela uma mensagem especial; ao completar o buquê, a carta aparece (há também o botão *Pular jogo*).
- Exibe um envelope rosa centralizado com **De: Elias** e **Para: Maria Clara** e um selo interativo em formato de coração.
- Ao clicar no selo (ou no envelope), a aba superior abre com uma animação 3D suave e a folha da carta desliza para fora, revelando a mensagem.
- Possui um botão **Fechar carta** para dobrar o envelope novamente.
- Acessível: o envelope pode ser aberto pelo teclado (`Enter` ou `Espaço`) e usa atributos ARIA.
- Layout responsivo, pensado para funcionar bem tanto no computador quanto no celular.

## Tecnologias

- **HTML5** – estrutura semântica do envelope, selo e carta
- **CSS3** – variáveis, gradientes, `perspective` e transformações 3D, animações
- **JavaScript (ES6)** – manipulação do DOM e eventos de clique/teclado
- **Google Fonts** – Caveat e Quicksand

## Estrutura do projeto

```
parabenizacoes/
├── index.html   # estrutura do envelope, selo e texto da carta
├── style.css    # paleta em tons de rosa, tipografia e animações 3D de abertura
├── script.js    # minijogo do buquê + interação para abrir e fechar a carta
├── flores/      # (opcional) fotos das flores: flor1.png … flor7.png
└── README.md    # documentação do projeto
```

| Arquivo      | Descrição                                                                 |
|--------------|---------------------------------------------------------------------------|
| `index.html` | Marcação do envelope (fundo, abas, rótulo De/Para, selo) e da carta.      |
| `style.css`  | Estilos, cores (`:root`), layout responsivo e animações da aba e da carta. |
| `script.js`  | Minijogo (canvas) das flores e as funções `openLetter()`/`closeLetter()`.  |

## Como executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/eliasfmelo/parabenizacoes.git
   ```
2. Entre na pasta:
   ```bash
   cd parabenizacoes
   ```
3. Abra o arquivo `index.html` no navegador (não precisa de instalação nem servidor).

## Publicação

O projeto é publicado com **GitHub Pages**, direto da branch `main` (pasta raiz), e fica disponível em:
https://eliasfmelo.github.io/parabenizacoes/

## Autor

Feito com carinho por **Elias Ferreira** — [github.com/eliasfmelo](https://github.com/eliasfmelo)
