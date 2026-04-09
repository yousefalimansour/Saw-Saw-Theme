/**
 * Saw-Saw Order Confirmation — overrides the shared `order-confirmation`
 * section type. This is the *override* flavor of external sections: the
 * schema is reused from the storefront's shared section (single source of
 * truth for what settings exist), only the React component is replaced.
 *
 * The shared schema fields we read here (snake_case) match exactly what the
 * storefront's `themes/sections/order-confirmation/schema.json` declares.
 */

interface SectionInstanceShape {
  id: string;
  type: string;
  settings: Record<string, unknown>;
  blocks?: unknown[];
}

interface SawSawOrderConfirmationProps {
  section: SectionInstanceShape;
  sectionIndex: number;
}

const SawSawOrderConfirmation = ({ section }: SawSawOrderConfirmationProps) => {
  const showProgress = section.settings.show_progress !== false;
  const showWhatsapp = section.settings.show_whatsapp !== false;
  const showTrackOrder = section.settings.show_track_order !== false;

  return (
    <section
      className="w-full min-h-screen flex flex-col items-center justify-center px-8 py-24"
      style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}
      dir="ltr"
      data-section-type="order-confirmation"
      data-theme-source="saw-saw"
    >
      <div className="w-full max-w-2xl text-center space-y-8">
        <p
          className="text-xs uppercase tracking-[0.32em]"
          style={{ color: 'hsl(var(--ext-accent, 36 27% 56%))' }}
        >
          Order Confirmed
        </p>

        <h1
          className="text-5xl md:text-7xl"
          style={{
            fontFamily: '"Noto Serif", serif',
            fontStyle: 'italic',
            fontWeight: 500,
            lineHeight: 0.95,
          }}
        >
          Thank you, kindly.
        </h1>

        <p className="text-base md:text-lg leading-relaxed opacity-80">
          Your edit has been received. We&apos;ll keep you posted as it makes
          its way to you — every step of the way.
        </p>

        {showProgress && (
          <div className="flex items-center justify-center gap-3 pt-4">
            {['Received', 'Curated', 'Dispatched', 'Delivered'].map((step, idx) => (
              <div key={step} className="flex items-center gap-3">
                <div
                  className="flex items-center gap-2"
                  style={{ opacity: idx === 0 ? 1 : 0.4 }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: 'hsl(var(--ext-accent, 36 27% 56%))' }}
                  />
                  <span className="text-xs uppercase tracking-[0.18em]">{step}</span>
                </div>
                {idx < 3 && (
                  <span
                    className="w-8 h-px"
                    style={{ backgroundColor: 'hsl(var(--ext-accent, 36 27% 56%))', opacity: 0.4 }}
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-center gap-4 pt-6">
          {showTrackOrder && (
            <a
              href="/profile"
              className="inline-flex items-center px-8 py-4 text-xs uppercase tracking-[0.24em] no-underline transition-colors"
              style={{
                border: '1px solid hsl(var(--foreground))',
                color: 'hsl(var(--foreground))',
              }}
            >
              Track Order
            </a>
          )}
          {showWhatsapp && (
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 text-xs uppercase tracking-[0.24em] no-underline transition-colors"
              style={{
                backgroundColor: 'hsl(var(--foreground))',
                color: 'hsl(var(--background))',
              }}
            >
              Get in Touch
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default SawSawOrderConfirmation;
