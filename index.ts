import './styles.css';
import manifest from './theme.json';
import settingsSchema from './settings_schema.json';
import type { ThemeModule } from '@numu/theme-sdk';

const theme: ThemeModule = {
  manifest: manifest as any,
  settingsSchema: settingsSchema as any,
  components: {
    HomePage: () => import('./components/HomePage').then(m => ({ default: m.default })),
    StoreHeader: () => import('./components/StoreHeader').then(m => ({ default: m.default })),
    StoreFooter: () => import('./components/StoreFooter').then(m => ({ default: m.default })),
    ProductCard: () => import('./components/ProductCard').then(m => ({ default: m.default })),
  },
};

export default theme;
