import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { resolve } from 'node:path';

/**
 * Saw Saw — external theme bundle config
 *
 * Builds a single ESM bundle (theme.js) + a single stylesheet (theme.css)
 * that the storefront loads at runtime. React/ReactDOM are externalized:
 * the bundle imports them from `data:` URLs that resolve to globals
 * (`window.__NUMU_REACT`, `window.__NUMU_REACT_DOM`) which the storefront
 * sets *before* loading the bundle.
 *
 * Two pitfalls the inline JSX shim solves (don't simplify these without
 * verifying — both have bitten us before):
 *
 *   1. jsx(type, props, key)                  // key is the 3rd positional arg
 *      createElement(type, props, ...children) // 3rd arg is children (variadic)
 *      → We must hoist `key` into props before calling createElement.
 *
 *   2. With jsxs, `props.children` is an ARRAY of static siblings.
 *      createElement takes children as VARIADIC args, so passing the array
 *      directly causes React to treat it as a single child and demand keys
 *      on every static sibling. We must spread the array.
 */
const REACT_SHIM =
  'data:text/javascript,export default window.__NUMU_REACT;' +
  'export const {useState,useEffect,useCallback,useMemo,useRef,useContext,createContext,lazy,Suspense,forwardRef,memo,Fragment,createElement}=window.__NUMU_REACT;';

const JSX_BODY =
  'const R=window.__NUMU_REACT;' +
  'const j=(t,p,k)=>{' +
  'const o=p||{};' +
  'const{children:c,...r}=o;' +
  'if(k!==void 0)r.key=k;' +
  'return c===void 0?R.createElement(t,r)' +
  ':Array.isArray(c)?R.createElement(t,r,...c)' +
  ':R.createElement(t,r,c);' +
  '};';

const JSX_RUNTIME_SHIM =
  'data:text/javascript,' +
  JSX_BODY +
  'export{j as jsx,j as jsxs};' +
  'export const Fragment=R.Fragment;';

const JSX_DEV_RUNTIME_SHIM =
  'data:text/javascript,' +
  JSX_BODY +
  'export{j as jsxDEV};' +
  'export const Fragment=R.Fragment;';

const REACT_DOM_SHIM = 'data:text/javascript,export default window.__NUMU_REACT_DOM;';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(__dirname, 'index.ts'),
      formats: ['es'],
      fileName: () => 'theme.js',
    },
    cssCodeSplit: false,
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
      ],
      output: {
        // Use stable chunk names so the storefront can pre-warm them and
        // so re-deploys don't break previously cached pages.
        chunkFileNames: 'chunks/[name].js',
        assetFileNames: (asset) => {
          if (asset.name && asset.name.endsWith('.css')) return 'theme.css';
          return 'assets/[name][extname]';
        },
        paths: {
          react: REACT_SHIM,
          'react/jsx-runtime': JSX_RUNTIME_SHIM,
          'react/jsx-dev-runtime': JSX_DEV_RUNTIME_SHIM,
          'react-dom': REACT_DOM_SHIM,
        },
      },
    },
  },
});
