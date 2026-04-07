/**
 * Saw Saw Footer — Ported from screen-prototype-app Layout.tsx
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
      dir="rtl"
    >
      <div
        className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 w-full max-w-7xl mx-auto text-sm"
        style={{ fontFamily: '"Manrope", "Cairo", sans-serif' }}
      >
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <span
            className="text-xl font-bold uppercase tracking-tighter"
            style={{
              fontFamily: '"Noto Serif", "Cairo", serif',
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
            نرفع فن الخزانة من خلال الدقة المعمارية واختيار المواد الخالدة.
          </p>
        </div>

        {/* Customer Care */}
        <div className="flex flex-col gap-4">
          <span
            className="text-[10px] uppercase font-bold mb-2"
            style={{
              fontFamily: '"Montserrat", "Cairo", sans-serif',
              letterSpacing: '0.2em',
              color: 'hsl(var(--primary))',
            }}
          >
            خدمة العملاء
          </span>
          {[
            { label: 'الشحن', href: '/shipping' },
            { label: 'الاسترجاع', href: '/returns' },
            { label: 'الأسئلة الشائعة', href: '/contact' },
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
              fontFamily: '"Montserrat", "Cairo", sans-serif',
              letterSpacing: '0.2em',
              color: 'hsl(var(--primary))',
            }}
          >
            تابعنا
          </span>
          {['انستجرام', 'تيك توك', 'بنترست'].map((name) => (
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
              fontFamily: '"Montserrat", "Cairo", sans-serif',
              letterSpacing: '0.2em',
              color: 'hsl(var(--primary))',
            }}
          >
            النشرة البريدية
          </span>
          <p
            className="text-[12px] mb-2"
            style={{ color: 'hsl(var(--muted-foreground))' }}
          >
            اشترك لمعاينة الكوليكشن الحصرية.
          </p>
          <div className="relative flex items-center group">
            <input
              type="email"
              placeholder="الإيميل"
              className="saw-input-line text-[12px]"
              style={{ paddingTop: '8px', paddingBottom: '8px' }}
            />
            <button
              type="button"
              aria-label="اشترك"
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

      {/* Bottom bar */}
      <div
        className="max-w-7xl mx-auto px-12 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
        style={{
          borderTop: '1px solid hsl(var(--border) / 0.1)',
        }}
      >
        <p
          className="text-[10px] uppercase"
          style={{
            fontFamily: '"Montserrat", "Cairo", sans-serif',
            letterSpacing: '0.15em',
            color: 'hsl(var(--muted-foreground))',
            opacity: 0.5,
          }}
        >
          © {currentYear} Saw Saw. جميع الحقوق محفوظة.
        </p>
        <div className="flex gap-6">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            style={{ color: 'hsl(var(--primary))' }}
            aria-label="الدفع"
          >
            <rect x="2" y="5" width="20" height="14" rx="2" />
            <line x1="2" y1="10" x2="22" y2="10" />
          </svg>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            style={{ color: 'hsl(var(--primary))' }}
            aria-label="تأمين"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </div>
      </div>
    </footer>
  );
};

export default StoreFooter;
