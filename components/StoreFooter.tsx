/**
 * Saw Saw Footer — The Gilded Curator (English / LTR)
 *
 * 4-column layout:
 *  - Brand + tagline
 *  - Customer Care links
 *  - Social links
 *  - Newsletter signup with arrow button
 *
 * Bottom bar with copyright and payment icons.
 */

const StoreFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="w-full mt-auto py-20"
      style={{ backgroundColor: 'hsl(40 20% 95%)' /* surface-container-low */ }}
      dir="ltr"
    >
      <div
        className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 w-full max-w-7xl mx-auto text-sm"
        style={{ fontFamily: '"Manrope", sans-serif' }}
      >
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <span
            className="text-xl font-bold uppercase tracking-tighter"
            style={{
              fontFamily: '"Noto Serif", serif',
              color: 'hsl(var(--primary))',
            }}
          >
            Saw Saw
          </span>
          <p
            className="leading-relaxed max-w-xs"
            style={{
              color: 'hsl(var(--muted-foreground))',
              opacity: 0.7,
            }}
          >
            The destination for curated luxury. We define the modern empire through precision tailoring and ethereal materials.
          </p>
        </div>

        {/* Customer Care */}
        <div className="flex flex-col gap-4">
          <span
            className="text-[10px] uppercase font-bold mb-2"
            style={{
              fontFamily: '"Montserrat", sans-serif',
              letterSpacing: '0.2em',
              color: 'hsl(var(--primary))',
            }}
          >
            Navigation
          </span>
          {[
            { label: 'Shipping', href: '/shipping' },
            { label: 'Returns', href: '/returns' },
            { label: 'FAQ', href: '/contact' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="no-underline transition-all"
              style={{ color: 'hsl(var(--muted-foreground))' }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Social */}
        <div className="flex flex-col gap-4">
          <span
            className="text-[10px] uppercase font-bold mb-2"
            style={{
              fontFamily: '"Montserrat", sans-serif',
              letterSpacing: '0.2em',
              color: 'hsl(var(--primary))',
            }}
          >
            Connect
          </span>
          {['Instagram', 'TikTok', 'Pinterest'].map((name) => (
            <a
              key={name}
              href="#"
              className="no-underline transition-all"
              style={{ color: 'hsl(var(--muted-foreground))' }}
            >
              {name}
            </a>
          ))}
        </div>

        {/* Newsletter */}
        <div className="flex flex-col gap-4">
          <span
            className="text-[10px] uppercase font-bold mb-2"
            style={{
              fontFamily: '"Montserrat", sans-serif',
              letterSpacing: '0.2em',
              color: 'hsl(var(--primary))',
            }}
          >
            Journal
          </span>
          <p
            className="text-[12px] mb-2"
            style={{ color: 'hsl(var(--muted-foreground))' }}
          >
            Subscribe for exclusive collection previews.
          </p>
          <div className="relative flex items-center group">
            <input
              type="email"
              placeholder="Email address"
              className="saw-input-line text-[12px]"
              style={{ paddingTop: '8px', paddingBottom: '8px' }}
            />
            <button
              type="button"
              aria-label="Subscribe"
              className="text-sm transition-opacity hover:opacity-70"
              style={{ color: 'hsl(var(--primary))' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar — centered copyright */}
      <div
        className="max-w-7xl mx-auto px-12 mt-20 pt-8 flex justify-center items-center"
        style={{
          borderTop: '1px solid hsl(var(--border) / 0.1)',
        }}
      >
        <p
          className="text-[11px]"
          style={{
            fontFamily: '"Manrope", sans-serif',
            color: 'hsl(var(--muted-foreground))',
            opacity: 0.6,
          }}
        >
          © {currentYear} Saw Saw. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default StoreFooter;
