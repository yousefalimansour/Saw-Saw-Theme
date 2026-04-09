import './styles.css';
import manifest from './theme.json';
import settingsSchema from './settings_schema.json';

// Section components are imported eagerly so they ship in the main theme.js
// chunk. Both are small (<3 kB each) so the chunking penalty is negligible
// and the runtime simpler — no Suspense fallback flash on first render.
//
// Note: the order-confirmation override does NOT ship a schema — it reuses
// the storefront's shared `order-confirmation` schema as the single source
// of truth. Only brand-new section types (like saw-saw-divider) need to
// declare their own schema here.
import sawSawDividerSchema from './sections/saw-saw-divider/schema.json';
import SawSawDivider from './sections/saw-saw-divider/SawSawDivider';
import SawSawOrderConfirmation from './sections/order-confirmation/OrderConfirmation';

/**
 * Inline ThemeModule shape — kept here so the bundle has zero non-React
 * runtime dependencies. The storefront's theme registry validates the
 * default export at load time, so this struct is the contract.
 */
type ComponentLoader = () => Promise<{ default: unknown }>;

interface ExternalSectionDefinition {
  /**
   * Optional — only required when the bundle introduces a brand-new section
   * type. When the section type matches an existing shared section, the
   * storefront keeps the shared schema and only swaps in this component.
   */
  schema?: Record<string, unknown>;
  component: unknown; // React.ComponentType<SectionComponentProps>
}

interface ThemeModule {
  manifest: Record<string, unknown>;
  settingsSchema: Record<string, unknown>;
  components: Record<string, ComponentLoader>;
  /**
   * Section definitions registered into the storefront's section registry
   * at runtime. Two flavors are supported by the storefront:
   *
   *  - **Override:** the `type` matches an existing shared section type
   *    (e.g. `order-confirmation`). The storefront keeps the shared schema
   *    and uses our component instead of the default. Used here to give
   *    the order-confirmation page an editorial-luxury treatment without
   *    redefining the schema.
   *
   *  - **New type:** the `type` is a brand-new identifier (e.g.
   *    `saw-saw-divider`). The storefront uses BOTH our schema and our
   *    component, and merchants can compose pages with it via the
   *    dashboard's section picker.
   */
  sections?: Record<string, ExternalSectionDefinition>;
}

const theme: ThemeModule = {
  manifest: manifest as Record<string, unknown>,
  settingsSchema: settingsSchema as Record<string, unknown>,
  components: {
    HomePage: () => import('./components/HomePage').then(m => ({ default: m.default })),
    StoreHeader: () => import('./components/StoreHeader').then(m => ({ default: m.default })),
    StoreFooter: () => import('./components/StoreFooter').then(m => ({ default: m.default })),
    ProductCard: () => import('./components/ProductCard').then(m => ({ default: m.default })),
    ProductsPage: () => import('./components/ProductsPage').then(m => ({ default: m.default })),
    ProductDetailPage: () => import('./components/ProductDetailPage').then(m => ({ default: m.default })),
    ContactPage: () => import('./components/ContactPage').then(m => ({ default: m.default })),
    CartDrawer: () => import('./components/CartDrawer').then(m => ({ default: m.default })),
  },
  sections: {
    // Brand-new section type — ships its own schema
    'saw-saw-divider': {
      schema: sawSawDividerSchema as Record<string, unknown>,
      component: SawSawDivider,
    },
    // Override of an existing shared section type — schema stays shared
    'order-confirmation': {
      component: SawSawOrderConfirmation,
    },
  },
};

export default theme;
