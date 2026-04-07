/**
 * Saw Saw Product Card — The Gilded Curator
 *
 * Editorial product card with the spec's signature interactions:
 *  - 4/5 aspect ratio framing (object-cover, never warps)
 *  - Slow editorial zoom (duration-700, scale-105) clipped by overflow-hidden
 *  - Ghost gold overlay (bg-primary/20) fades in on hover
 *  - "Add to Cart" CTA slides up from the bottom (translate-y-4 → 0)
 *  - Razor-sharp 0px corners
 *  - Noto Serif name + Montserrat-tracked price in primary gold
 */

const ProductCard = (props: any) => {
  const { product } = props;
  if (!product) return null;

  const price = product.price ? (product.price / 100).toLocaleString('ar-EG') : '0';
  const comparePrice = product.compare_at_price
    ? (product.compare_at_price / 100).toLocaleString('ar-EG')
    : null;
  const imageUrl =
    product.images?.[0]?.url ||
    product.images?.[0] ||
    product.image_url ||
    '';
  const href = `/product/${product.slug || product.id}`;

  return (
    <div className="group flex flex-col" dir="rtl">
      {/* ── Image frame: aspect-[4/5], overflow-hidden so the zoom is clipped ── */}
      <a
        href={href}
        className="block overflow-hidden no-underline relative"
        style={{
          aspectRatio: '4/5',
          backgroundColor: 'hsl(40 15% 93%)' /* surface-container */,
        }}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-xs"
            style={{ opacity: 0.3 }}
          >
            No Image
          </div>
        )}

        {/* Ghost gold overlay — fades in on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ backgroundColor: 'hsl(var(--primary) / 0.2)' }}
        />

        {/* Slide-up CTA — translate-y-4 → translate-y-0 with fade */}
        <div className="absolute inset-x-0 bottom-0 p-6 flex justify-center">
          <span
            className="inline-block text-[11px] font-bold uppercase opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out"
            style={{
              backgroundColor: 'hsl(var(--primary))',
              color: '#ffffff',
              padding: '14px 32px',
              letterSpacing: '0.2em',
              fontFamily: '"Montserrat", "Cairo", sans-serif',
            }}
          >
            أضف للسلة
          </span>
        </div>
      </a>

      {/* ── Product info ── */}
      <div className="mt-5 flex flex-col gap-2">
        <a
          href={href}
          className="no-underline"
          style={{ color: 'hsl(var(--foreground))' }}
        >
          <h3
            className="text-lg leading-snug"
            style={{
              fontFamily: '"Noto Serif", "Cairo", serif',
              fontWeight: 400,
              fontStyle: 'italic',
            }}
          >
            {product.name}
          </h3>
        </a>

        <div
          className="text-sm"
          style={{
            fontFamily: '"Montserrat", "Cairo", sans-serif',
            letterSpacing: '0.15em',
            color: 'hsl(var(--primary))',
            fontWeight: 700,
          }}
        >
          {comparePrice && (
            <span
              className="line-through mr-2"
              style={{ color: 'hsl(var(--muted-foreground))', opacity: 0.5 }}
            >
              {comparePrice} ج.م
            </span>
          )}
          <span>{price} ج.م</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
