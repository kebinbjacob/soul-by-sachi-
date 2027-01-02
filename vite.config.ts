import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function productionCspPlugin(): Plugin {
  return {
    name: 'inject-production-csp',
    apply: 'build',
    transformIndexHtml(html) {
      const cspMeta =
        '    <meta http-equiv="Content-Security-Policy" content="default-src \'self\'; script-src \'self\'; style-src \'self\' https://fonts.googleapis.com; font-src \'self\' https://fonts.gstatic.com; img-src \'self\' data:; connect-src \'self\'; object-src \'none\'; base-uri \'self\'; form-action \'none\';" />';
      return html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n${cspMeta}`);
    },
  };
}

export default defineConfig({
  plugins: [react(), productionCspPlugin()],
  build: {
    sourcemap: false,
  },
});
