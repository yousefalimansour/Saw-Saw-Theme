/**
 * Saw Saw Header — Ported from screen-prototype-app Layout.tsx
 *
 * Fixed glassmorphism nav with logo, nav links, search, cart, and language.
 * Uses Tailwind utilities with the exact classes from the prototype,
 * but since we can't rely on Tailwind config, we use inline styles for colors.
 */

const StoreHeader = () => {
  const navLinks = [
    { name: 'Home', nameAr: 'الرئيسية', path: '/', active: true },
    { name: 'Shop', nameAr: 'المتجر', path: '/products', active: false },
    { name: 'About', nameAr: 'عن البراند', path: '/about', active: false },
    { name: 'Contact', nameAr: 'تواصل', path: '/contact', active: false },
  ];

  return (
    <header
      className="fixed top-0 w-full flex justify-between items-center px-8 py-6 max-w-full z-50 transition-all duration-300"
      style={{
        backgroundColor: 'hsl(var(--background) / 0.8)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
      }}
      dir="rtl"
    >
      {/* Right: Logo + Nav */}
      <div className="flex items-center gap-8">
        <a href="/" className="flex items-center gap-2 no-underline">
          <span
            className="text-2xl font-bold tracking-tighter"
            style={{
              fontFamily: '"Noto Serif", "Cairo", serif',
              color: 'hsl(var(--foreground))',
            }}
          >
            Saw Saw
          </span>
        </a>
        <nav className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className="text-lg uppercase no-underline transition-colors"
              style={{
                fontFamily: '"Noto Serif", "Cairo", serif',
                letterSpacing: '0.1em',
                color: link.active ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
                fontWeight: link.active ? 700 : 400,
                borderBottom: link.active ? '2px solid hsl(var(--primary))' : 'none',
                paddingBottom: link.active ? '4px' : '0',
              }}
            >
              {link.nameAr}
            </a>
          ))}
        </nav>
      </div>

      {/* Left: Search, Cart, Language */}
      <div className="flex items-center gap-6">
        {/* Search (desktop only) */}
        <div
          className="hidden lg:flex items-center pb-1"
          style={{ borderBottom: '1px solid hsl(var(--border))' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: 'hsl(var(--border))' }}>
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="ابحث في المنتجات..."
            className="bg-transparent border-none focus:outline-none text-sm font-light w-48 mr-2"
            style={{
              fontStyle: 'italic',
              color: 'hsl(var(--foreground))',
            }}
          />
        </div>

        {/* Cart */}
        <a
          href="/cart"
          aria-label="عربة التسوق"
          className="flex items-center transition-opacity hover:opacity-80 no-underline"
          style={{ color: 'hsl(var(--primary))' }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </a>

        {/* Language */}
        <button
          aria-label="اللغة"
          className="flex items-center transition-opacity hover:opacity-80"
          style={{ color: 'hsl(var(--primary))' }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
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
