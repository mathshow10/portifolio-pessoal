---
titulo: Auxiliador
categoria: principal
ordem: 2
contexto: Projeto pessoal · Visão computacional
frase: Programa para Windows que lê a tela de um MMORPG que jogo nas horas vagas (sem ligação com o meu trabalho) e cuida das partes repetitivas, como curar, comer e avisar quando cai um item raro. Ele trabalha só com a imagem da janela, sem ler a memória do jogo.
destaques:
  - Acha itens e ícones com OpenCV. No meu PC, procurar na tela inteira leva 65 ms. Em volta da última posição, 0,7 ms.
  - O OCR trocava dígitos (396 virava 3%). Hoje cada número é preparado de quatro jeitos e só vale quando sai igual em duas leituras.
  - São 21 funções, cada uma na sua thread. Quando duas querem soltar magia no mesmo segundo, um relógio único decide a vez, e a cura passa na frente.
  - Mais de 30 roteiros de teste usam recortes de tela salvos e rodam no GitHub Actions a cada envio, sem precisar do jogo.
stack: [Python, OpenCV, NumPy, OCR do Windows, Tkinter, GitHub Actions]
repositorio: https://github.com/mathshow10/helper-medivia
experimente: leitura-de-tela
imagens:
  - src: projetos/auxiliador/leitura.webp
    legenda: Recortes do jogo ao lado do que o programa leu em cada um, em verde.
    largura: 1680
    altura: 888
  - src: projetos/auxiliador/painel.webp
    legenda: O painel, com um cartão para cada função e o status ao vivo.
    largura: 880
    altura: 1180
---
