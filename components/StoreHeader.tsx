/**
 * Saw Saw Header — The Gilded Curator (English / LTR)
 *
 * Fixed glassmorphism nav with logo, nav links, search, cart, and account.
 *
 * The storefront wires merchant-edited settings (defined in
 * `settings_schema.json` and stored on the active store row) into this
 * component as a single `settings` prop. The shape mirrors the schema's
 * `key` fields. Components inside the bundle can also fall back to
 * `window.__NUMU_THEME_SETTINGS` for nested children that don't have
 * direct prop access.
 */

type SawSawSettings = {
  primary?: string;
  secondary?: string;
  accent?: string;
  background?: string;
  foreground?: string;
  radius?: number;
  headingFont?: string;
  brandText?: string;
  enableAnimations?: boolean;
};

interface StoreHeaderProps {
  settings?: SawSawSettings;
}

const StoreHeader = ({ settings }: StoreHeaderProps = {}) => {
  // Per-bundle defaults that mirror settings_schema.json. Lets the component
  // render correctly during dev (e.g. building in isolation) when no
  // storefront is providing settings.
  const brandText = settings?.brandText ?? 'Saw Saw';
  // The accent (gold) drives the brand mark stroke + decorative elements.
  // The storefront also exposes hex values as HSL channels under
  // `--ext-<key>`, so themes that prefer Tailwind-style alpha modifiers can
  // use `hsl(var(--ext-accent) / 0.5)` instead of inline styles.
  const accentColor = settings?.accent ?? '#b1a670';

  const navLinks = [
    { name: 'Home', path: '/', active: true },
    { name: 'Shop', path: '/products', active: false },
    { name: 'About', path: '/about', active: false },
    { name: 'Contact', path: '/contact', active: false },
  ];

  return (
    <header
      className="fixed top-0 w-full grid grid-cols-3 items-center px-8 py-6 max-w-full z-50 transition-all duration-300"
      style={{
        backgroundColor: 'hsl(var(--background) / 0.8)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
      }}
      dir="ltr"
    >
      {/* Left: Logo */}
      <div className="flex items-center justify-self-start">
        <a href="/" className="flex items-center gap-3 no-underline">
          {/* Small dark logo mark */}
          <span
            className="inline-flex items-center justify-center"
            style={{
              width: '40px',
              height: '40px',
              backgroundColor: 'hsl(var(--foreground))',
            }}
            aria-hidden="true"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="1.8">
              <path d="M3 12h18M3 7h18M3 17h18" />
            </svg>
          </span>
          <span
            className="text-2xl font-bold tracking-tight"
            style={{
              fontFamily: '"Noto Serif", serif',
              color: 'hsl(var(--foreground))',
            }}
          >
            {brandText}
          </span>
        </a>
      </div>

      {/* Center: Nav */}
      <nav className="hidden md:flex gap-10 justify-self-center">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.path}
            className="text-sm uppercase no-underline transition-colors"
            style={{
              fontFamily: '"Montserrat", sans-serif',
              letterSpacing: '0.2em',
              color: link.active ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
              fontWeight: link.active ? 700 : 500,
              borderBottom: link.active ? '1px solid hsl(var(--primary))' : 'none',
              paddingBottom: link.active ? '6px' : '0',
            }}
          >
            {link.name}
          </a>
        ))}
      </nav>

      {/* Right: Icons */}
      <div className="flex items-center gap-6 justify-self-end">
        {/* Search icon */}
        <button
          type="button"
          aria-label="Search"
          className="flex items-center transition-opacity hover:opacity-80"
          style={{ color: 'hsl(var(--primary))' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
          </svg>
        </button>

        {/* Cart */}
        <a
          href="/cart"
          aria-label="Shopping cart"
          className="flex items-center transition-opacity hover:opacity-80 no-underline"
          style={{ color: 'hsl(var(--primary))' }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </a>

        {/* Region / globe */}
        <button
          type="button"
          aria-label="Region"
          className="flex items-center transition-opacity hover:opacity-80"
          style={{ color: 'hsl(var(--primary))' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            <path d="M2 12h20" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default StoreHeader;
