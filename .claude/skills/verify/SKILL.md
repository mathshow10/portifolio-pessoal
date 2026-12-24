---
name: verify
description: Confere uma mudança no portfólio montando o site, o currículo em PDF e olhando as páginas. Use antes de todo PR que muda páginas, dados, projetos, estilos ou scripts.
---

A `main` é o site no ar: o que entra nela é publicado na hora.

1. **Montagem:** `npm run build`, que também confere os tipos.
2. **Currículo:** `npm run pdf` e abra o arquivo em `dist/`. Precisa continuar em duas folhas.
3. **Abra o site:** `npm run dev` e http://localhost:4321/portifolio-pessoal/. Olhe a página inicial e `/cv` no tema
   claro e no escuro, em largura de celular (375 px) e de computador.
4. **Demonstrações:** se mudou algo nelas, use a leitura de tela e o painel dentro do celular.
5. **Tente quebrar:** textos longos, imagem faltando, link com e sem a barra no fim, JavaScript desligado.
6. **Conte o resultado:** o que rodou, o que apareceu e o que não deu para testar.
