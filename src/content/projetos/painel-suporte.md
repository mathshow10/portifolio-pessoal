---
titulo: Painel de Suporte
categoria: principal
ordem: 1
contexto: Projeto pessoal · Suporte de jogos
frase: Ferramenta que criei para o meu trabalho de suporte em jogos, para responder tickets mais rápido e com menos erro. Ela guarda as respostas prontas da equipe, acha a certa para cada mensagem do jogador e usa IA só quando precisa, para melhorar texto, resumir ticket e montar o reporte de bug. Roda no Windows e funciona em qualquer programa, inclusive no navegador.
destaques:
  - "Digitar ;pag em qualquer caixa de texto abre as respostas, e Enter cola o texto formatado. Ctrl+F11 sugere a resposta certa, buscando antes em tickets já resolvidos, sem gastar IA."
  - Um cartão na página do ticket sugere a resposta a partir da conversa inteira, com botões para colar, pedir outra versão e resumir. Ele nunca envia sozinho.
  - A extensão do Chrome lê e cola direto no ticket, sem teclas simuladas. Ela resolveu um problema real, porque o anti-cheat do jogo bloqueava a colagem automática.
  - São mais de 120 testes automáticos, do atalho digitado até o texto colado. Rodam no GitHub Actions a cada envio.
  - Um alerta do Windows avisa quando a fila de tickets ou de denúncias passa do limite.
  - O Google Gemini melhora rascunhos (Ctrl+F10) e resume tickets (Ctrl+F8). E-mails e números longos do texto viram marcadores antes do envio.
  - Ctrl+F9 guarda uma resposta nova no acervo, e um relatório mostra quais ainda faltam.
stack: [Python, Tkinter, API do Windows, Google Gemini, JavaScript, Extensão do Chrome, pytest, GitHub Actions]
repositorio: https://github.com/mathshow10/painel-suporte
imagens:
  - src: projetos/painel-suporte/cartao.png
    legenda: Cartão ao lado de um ticket inventado, com a sugestão pronta para conferir e colar.
    largura: 1440
    altura: 621
  - src: projetos/painel-suporte/expansor.png
    legenda: Digitar ;pa em qualquer caixa de texto abre as respostas que começam assim.
    largura: 550
    altura: 245
---
