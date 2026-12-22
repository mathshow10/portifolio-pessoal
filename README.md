# Portfólio pessoal

[![Deploy](https://github.com/mathshow10/portifolio-pessoal/actions/workflows/deploy.yml/badge.svg)](https://github.com/mathshow10/portifolio-pessoal/actions/workflows/deploy.yml)

**No ar em https://mathshow10.github.io/portifolio-pessoal/**

Site de portfólio do **Matheus Lencione**: quem sou, trajetória e projetos.
Minimalista, rápido, com tema claro/escuro e algumas interações discretas.

Feito com [Astro](https://astro.build), CSS puro e pouco JavaScript: tema, menu do celular e a demonstração do Auxiliador.

## Rodando localmente

Requisitos: Node.js 22.23.4 ou mais recente.

```bash
npm install
npm run dev
```

Abra http://localhost:4321/portifolio-pessoal/

## Onde editar cada coisa

| O quê | Onde |
|---|---|
| Nome, título, apresentação, fatos, foto, e-mail e links | `src/data/perfil.ts` → `perfil` |
| Experiência | `src/data/perfil.ts` → `experiencias` |
| Habilidades | `src/data/perfil.ts` → `habilidades` |
| Formação, destaques e idiomas | `src/data/perfil.ts` → `formacao`, `destaques`, `idiomas` |
| Projetos | `src/content/projetos/*.md` |
| Cores e fontes | `src/styles/global.css` (variáveis no topo) |
| Imagem de prévia do link (WhatsApp, LinkedIn) | `public/compartilhar.jpg`, 1200 x 630 |

O currículo em Markdown (`/cv.md`), o currículo em PDF e o bloco "Para recrutadores" são gerados a partir desses mesmos dados.

## Currículo em PDF

A página `/cv` é o currículo em formato A4. Na publicação, `npm run pdf` transforma essa página em
`curriculo-matheus-lencione.pdf`, que é o arquivo aberto pelo botão "Currículo em PDF".
No `npm run dev` o botão abre a própria página `/cv`, que tem um botão "Salvar como PDF".

Para caber em duas folhas, o PDF mostra com detalhes os projetos da lista `detalhados`, em `src/pages/cv.astro`, e resume os outros. O `/cv.md` traz tudo.

Para gerar o PDF no seu computador:

```bash
npx playwright install chromium   # só na primeira vez
npm run build
npm run pdf                        # cria dist/curriculo-matheus-lencione.pdf
```

## Adicionando um projeto novo

Crie um arquivo em `src/content/projetos/`, por exemplo `meu-projeto.md`:

```md
---
titulo: Meu Projeto
categoria: principal              # principal = cartão grande | outro = "Outros projetos"
ordem: 3                          # menor aparece primeiro
contexto: FEPI · Nome da matéria  # texto pequeno no canto do cartão
frase: Uma ou duas frases sobre o que ele resolve.
destaques:                        # só aparecem nos cartões principais
  - O que você fez, com resultado.
  - Outra coisa importante.
stack: [Python, FastAPI]
repositorio: https://gitlab.com/mathshow10/meu-projeto   # GitHub ou GitLab
demo: https://exemplo.com         # opcional: link "Abrir a demonstração"
textoDemo: Abrir o site           # opcional: troca o texto desse link
imagens:                          # opcional, só nos cartões principais
  - src: projetos/meu-projeto/tela.png   # arquivo dentro de public/
    legenda: O que aparece na imagem.
    largura: 800
    altura: 450
---
```

### Demonstração dentro do cartão

O campo `experimente` coloca uma demonstração no cartão principal:

- `celular`: abre o endereço de `demo` dentro de um celular, depois do clique (`src/components/PainelNoCelular.astro`).
  Em tela pequena ficam só as imagens e o link.
- `leitura-de-tela`: a leitura de tela do Auxiliador refeita em JavaScript, em cima de um jogo inventado
  (`src/components/LeituraDeTela.astro` e `src/scripts/leitura/`).

Para ligar o projeto a uma experiência, coloque o nome do arquivo (sem `.md`) em `projetos` dentro de `experiencias`.

## Publicação

Cada push na branch `main` publica o site no GitHub Pages pelo workflow em `.github/workflows/deploy.yml`.

Na primeira vez, ative em **Settings → Pages → Build and deployment → Source: GitHub Actions**.
O endereço será https://mathshow10.github.io/portifolio-pessoal/

Para usar um domínio próprio, ajuste `site` e remova `base` em `astro.config.mjs`.
