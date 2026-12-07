import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          imovel: path.resolve(__dirname, 'consorcio-de-imovel/index.html'),
          automovel: path.resolve(__dirname, 'consorcio-de-automovel/index.html'),
          maquinas: path.resolve(__dirname, 'consorcio-de-maquinas-pesadas/index.html'),
          comoFunciona: path.resolve(__dirname, 'como-funciona/index.html'),
          sobre: path.resolve(__dirname, 'sobre/index.html'),
          contato: path.resolve(__dirname, 'solicite-uma-proposta/index.html'),
          blog: path.resolve(__dirname, 'blog/index.html'),
          blogImovelPilar: path.resolve(
            __dirname,
            'blog/consorcio-de-imovel-como-funciona/index.html',
          ),
          blogLanceEmbutido: path.resolve(
            __dirname,
            'blog/lance-embutido-consorcio/index.html',
          ),
          blogNaoContemplado: path.resolve(
            __dirname,
            'blog/nao-contemplado-consorcio/index.html',
          ),
          blogConsorcioVsFinanciamento: path.resolve(
            __dirname,
            'blog/consorcio-ou-financiamento-imovel/index.html',
          ),
          blogAutomovelComoFunciona: path.resolve(
            __dirname,
            'blog/consorcio-de-automovel-como-funciona/index.html',
          ),
          blogAutomovelLance: path.resolve(
            __dirname,
            'blog/como-dar-lance-consorcio-automovel/index.html',
          ),
          blogMaquinasCnpj: path.resolve(
            __dirname,
            'blog/consorcio-de-maquinas-pesadas-cnpj/index.html',
          ),
          blogMaquinasComparacao: path.resolve(
            __dirname,
            'blog/consorcio-ou-financiamento-caminhoes-maquinas/index.html',
          ),
          blogFgtsImovel: path.resolve(
            __dirname,
            'blog/fgts-consorcio-imovel/index.html',
          ),
          blogCarroComparacao: path.resolve(
            __dirname,
            'blog/consorcio-ou-financiamento-carro/index.html',
          ),
          blogCaminhoesTransportadoras: path.resolve(
            __dirname,
            'blog/consorcio-caminhoes-transportadoras/index.html',
          ),
          blogTaxaAdministracao: path.resolve(
            __dirname,
            'blog/taxa-administracao-fundo-reserva-consorcio/index.html',
          ),
          blogCartaContemplada: path.resolve(
            __dirname,
            'blog/carta-contemplada-ou-grupo-aberto/index.html',
          ),
          simulador: path.resolve(__dirname, 'simulador/index.html'),
          politicaPrivacidade: path.resolve(
            __dirname,
            'politica-de-privacidade/index.html',
          ),
          termosUso: path.resolve(__dirname, 'termos-de-uso/index.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
