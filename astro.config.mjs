// @ts-check
import { defineConfig } from 'astro/config';

// Publicado em GitHub Pages: https://mathshow10.github.io/portifolio-pessoal/
// Se for usar domínio próprio, troque `site` e remova `base`.
export default defineConfig({
  site: 'https://mathshow10.github.io',
  base: '/portifolio-pessoal',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  vite: {
    build: {
      // Mantém o CSS funcionando em navegadores e celulares mais antigos.
      cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari14', 'ios14'],
    },
  },
});
