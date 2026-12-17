import {
  createServer,
  defineConfig,
  type Plugin,
  type ViteDevServer,
} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import svgr from 'vite-plugin-svgr';
import { cvFileName } from './src/configs/cvFile';

const cvModule = '/src/utils/createCV.ts';

// renders the CV with jsPDF in Node; Vite loads the TS and asset imports
const renderCv = async (server: ViteDevServer): Promise<Uint8Array> => {
  const { default: createCV } = await server.ssrLoadModule(cvModule);
  return new Uint8Array(createCV().output('arraybuffer'));
};

// serves the CV PDF as a static file: fresh per request in dev,
// emitted next to index.html in the build
const cvPdf = (): Plugin => {
  let root = process.cwd();
  return {
    name: 'cv-pdf',
    configResolved(config) {
      root = config.root;
    },
    configureServer(server) {
      server.middlewares.use(`/${cvFileName}`, (_req, res, next) => {
        renderCv(server)
          .then((pdf) => {
            res.setHeader('Content-Type', 'application/pdf');
            res.end(pdf);
          })
          .catch(next);
      });
    },
    async generateBundle() {
      const server = await createServer({
        root,
        configFile: false,
        plugins: [svgr()],
        server: { middlewareMode: true, ws: false },
        appType: 'custom',
        logLevel: 'silent',
      });
      try {
        this.emitFile({
          type: 'asset',
          fileName: cvFileName,
          source: await renderCv(server),
        });
      } finally {
        await server.close();
      }
    },
  };
};

// https://vite.dev/config/
export default defineConfig({
  server: { port: 3000 },
  plugins: [react(), tailwindcss(), svgr(), cvPdf()],
});
