import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { numuThemePlugin } from '@numu/theme-sdk/vite-plugin';

export default defineConfig({
  plugins: [react(), numuThemePlugin()],
});
