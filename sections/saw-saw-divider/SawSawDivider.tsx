/**
 * SawSawDivider — a brand-new section type contributed by the Saw-Saw bundle.
 *
 * Demonstrates that external themes can register entirely new section types
 * (not just override shared ones). Renders an editorial divider with a
 * single italic phrase and gilded rule lines, on-brand for Saw-Saw.
 */

interface SectionInstanceShape {
  id: string;
  type: string;
  settings: Record<string, unknown>;
  blocks?: unknown[];
}

interface SawSawDividerProps {
  section: SectionInstanceShape;
  sectionIndex: number;
}

const SawSawDivider = ({ section }: SawSawDividerProps) => {
  const phrase = (section.settings.phrase as string) ?? "Carefully Curated";
  const accent = (section.settings.accent_color as string) ?? "#b1a670";

  return (
    <section
      className="w-full py-16 px-8 flex items-center justify-center"
      style={{ backgroundColor: 'hsl(var(--background))' }}
      data-section-type="saw-saw-divider"
    >
      <div className="w-full max-w-5xl flex items-center gap-6">
        <div
          className="flex-1"
          style={{
            height: '1px',
            backgroundColor: accent,
            opacity: 0.7,
          }}
          aria-hidden="true"
        />
        <span
          className="text-base md:text-lg italic tracking-[0.18em] uppercase whitespace-nowrap"
          style={{
            fontFamily: '"Noto Serif", serif',
            color: accent,
            letterSpacing: '0.18em',
          }}
        >
          {phrase}
        </span>
        <div
          className="flex-1"
          style={{
            height: '1px',
            backgroundColor: accent,
            opacity: 0.7,
          }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
};

export default SawSawDivider;
