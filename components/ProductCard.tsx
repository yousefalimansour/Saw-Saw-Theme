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

  const fmt = (cents: number) =>
    (cents / 100).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  const price = product.price ? fmt(product.price) : '0.00';
  const comparePrice = product.compare_at_price ? fmt(product.compare_at_price) : null;
  const imageUrl =
    product.images?.[0]?.url ||
    product.images?.[0] ||
    product.image_url ||
    '';
  const href = `/product/${product.slug || product.id}`;

  return (
    <div className="group flex flex-col" dir="ltr">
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
              fontFamily: '"Montserrat", sans-serif',
            }}
          >
            Add to Cart
          </span>
        </div>
      </a>

      {/* ── Product info ── */}
      <div className="mt-5 flex flex-col gap-1.5">
        {/* Name — italic gold serif */}
        <a href={href} className="no-underline">
          <h3
            className="text-xl leading-snug"
            style={{
              fontFamily: '"Noto Serif", serif',
              fontStyle: 'italic',
              fontWeight: 400,
              color: 'hsl(var(--primary))',
            }}
          >
            {product.name}
          </h3>
        </a>

        {/* Price — plain dark Manrope below */}
        <div
          className="text-sm"
          style={{
            fontFamily: '"Manrope", sans-serif',
            color: 'hsl(var(--foreground))',
            fontWeight: 500,
          }}
        >
          <span>${price}</span>
          {comparePrice && (
            <span
              className="line-through ml-2"
              style={{ color: 'hsl(var(--muted-foreground))', opacity: 0.5 }}
            >
              ${comparePrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
