import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { numuThemePlugin } from '@numu/theme-sdk/vite-plugin';

/**
 * The @numu/theme-sdk plugin externalizes React and rewrites
 * `react/jsx-runtime` imports to a tiny shim that pulls React off
 * `window.__NUMU_REACT`. The shim that ships with the SDK aliases
 * `jsx`/`jsxs` straight to `React.createElement`, but those two have
 * TWO incompatible differences:
 *
 *   1. jsx(type, props, key)                  // key is the 3rd positional arg
 *      createElement(type, props, ...children) // 3rd arg is children (variadic)
 *      → We must hoist `key` into props.
 *
 *   2. With jsxs, `props.children` is an ARRAY of static siblings.
 *      createElement takes children as VARIADIC args, so passing an array
 *      directly as the 3rd arg causes React to treat it as a single child
 *      that happens to be an array — and then it demands keys on every
 *      static sibling. We must spread the array.
 *
 * The corrected shim below handles both cases.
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
  // numuThemePlugin is cast to any because the SDK ships its own copy of Vite,
  // so its Plugin<any> type isn't structurally identical to ours. Runtime is fine.
  plugins: [react(), numuThemePlugin() as any],
  build: {
    rollupOptions: {
      output: {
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
