# Portfólio pessoal

Site de portfólio do Matheus Lencione, em Astro e CSS puro, com currículo em PDF gerado dos mesmos dados.
No ar em https://mathshow10.github.io/portifolio-pessoal/. Tudo em português do Brasil.

## Onde está cada coisa
- `src/data/perfil.ts`: apresentação, experiência, habilidades e formação. `src/content/projetos/*.md`: um arquivo por projeto.
- `src/pages/cv.astro`: o currículo. `src/styles/global.css`: cores e fontes. O `README.md` explica o resto.

## Como testar
Precisa do Node 22.23.4 ou mais novo. Se faltar `node_modules`, `npm install`.
- `npm run build`: confere os tipos e monta o site em `dist/`.
- `npm run pdf`: gera o currículo em `dist/`. Ele precisa continuar em duas folhas.
- `npm run dev` e http://localhost:4321/portifolio-pessoal/: olhe no tema claro e no escuro, em celular e computador.

## Nunca
- Inventar experiência, resultado ou data.
- Pôr dado pessoal que ainda não está no site. O repositório é público.
- Deixar cópia de arquivo dentro de `src/pages/` ou `src/content/`: ela vira página ou projeto no site.
- Editar `node_modules/`, `dist/` ou `.astro/`: são gerados.
- Apagar arquivo do dono.

## Git
- **A `main` é o site no ar**: o que entra nela é publicado na hora.
- Toda mudança vai num branch, com PR, e só entra na `main` quando o dono aprovar. Nunca junte um PR por conta própria.
- Antes de cada PR: use a skill `verify`, rode `/code-review medium` e leia o diff inteiro procurando dado pessoal.
- Commit e PR, inclusive a descrição, sem coautoria nem assinatura do Claude. Branch e título de PR dizem o que mudou, sem "claude".
- O autor do commit é sempre o dono do repositório. Antes do primeiro commit, confira `git config user.name` e `user.email`. O e-mail
  é sempre o que termina em `@users.noreply.github.com`: se faltar (comum em sessão na nuvem), procure-o com
  `git log --no-merges --format="%an <%ae>"`. Nunca use outro e-mail dele.
