/**
 * Saw Saw ProductDetailPage — sticky split-screen editorial layout
 *
 * Following the Gilded Curator design spec part 2 §3 ("The 'Sticky'
 * Split-Screen"). Left half: large product image pinned to viewport.
 * Right half: scrollable editorial details (kicker, italic serif name,
 * price, description, size selector, color swatches, qty + add-to-cart,
 * the "Crafted From" facts grid, related products).
 *
 * Receives `{ data: { product, related, addToCart } }` from the host
 * storefront's ProductDetailPage shell — never imports host contexts.
 */

import { useState } from 'react';

interface ProductLite {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  variants?: {
    sizes?: string[];
    colors?: { name: string; hex: string }[];
  };
  stock?: number;
  isNew?: boolean;
}

interface ProductDetailData {
  product: ProductLite;
  related: ProductLite[];
  addToCart: (qty: number, size?: string, color?: string) => void;
}

interface ProductDetailPageProps {
  data?: ProductDetailData;
}

const ProductDetailPage = ({ data }: ProductDetailPageProps) => {
  if (!data?.product) {
    return (
      <div
        className="w-full flex items-center justify-center"
        dir="ltr"
        style={{
          minHeight: '100vh',
          backgroundColor: 'hsl(var(--background))',
          paddingTop: '120px',
        }}
      >
        <div className="text-center">
          <p
            style={{
              fontFamily: '"Noto Serif", serif',
              fontStyle: 'italic',
              fontSize: '24px',
              color: 'hsl(var(--muted-foreground))',
              marginBottom: '16px',
            }}
          >
            This piece is no longer available.
          </p>
          <a
            href="/products"
            className="no-underline"
            style={{
              fontFamily: '"Montserrat", sans-serif',
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.25em',
              color: 'hsl(var(--primary))',
              borderBottom: '1px solid hsl(var(--primary))',
              paddingBottom: '4px',
            }}
          >
            Browse the collection
          </a>
        </div>
      </div>
    );
  }

  const { product, related, addToCart } = data;

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState<string | undefined>(product.variants?.sizes?.[0]);
  const [color, setColor] = useState<string | undefined>(product.variants?.colors?.[0]?.name);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const formatPrice = (cents: number) =>
    `$${(cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const handleAdd = () => {
    addToCart(qty, size, color);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      className="w-full"
      dir="ltr"
      style={{
        backgroundColor: 'hsl(var(--background))',
        paddingTop: '96px',
      }}
    >
      {/* Sticky split-screen */}
      <div className="flex flex-col md:flex-row">
        {/* LEFT — sticky image (half-screen) */}
        <section className="w-full md:w-1/2">
          <div
            className="sticky overflow-hidden"
            style={{
              top: '96px',
              height: 'calc(100vh - 96px)',
              backgroundColor: 'hsl(40 15% 93%)',
            }}
          >
            <img
              src={product.images?.[activeImage] ?? product.images?.[0] ?? ''}
              alt={product.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {product.images && product.images.length > 1 && (
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`View image ${idx + 1}`}
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: idx === activeImage ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.6)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'background-color 0.3s',
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* RIGHT — scrollable editorial details */}
        <section className="w-full md:w-1/2 px-8 md:px-16 py-16 md:py-24">
          {/* Breadcrumb */}
          <div
            className="flex items-center gap-3 mb-12"
            style={{
              fontFamily: '"Montserrat", sans-serif',
              fontSize: '10px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.25em',
              color: 'hsl(var(--muted-foreground))',
            }}
          >
            <a href="/" className="no-underline" style={{ color: 'inherit' }}>Home</a>
            <span>/</span>
            <a href="/products" className="no-underline" style={{ color: 'inherit' }}>Atelier</a>
            <span>/</span>
            <span style={{ color: 'hsl(var(--primary))' }}>{product.name}</span>
          </div>

          {/* Kicker */}
          {product.isNew && (
            <span
              className="block mb-4"
              style={{
                fontFamily: '"Montserrat", sans-serif',
                fontSize: '10px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.3em',
                color: 'hsl(var(--primary))',
              }}
            >
              New Arrival — Limited Edition
            </span>
          )}

          {/* Title */}
          <h1
            className="leading-[1.05] mb-6"
            style={{
              fontFamily: '"Noto Serif", serif',
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: 'clamp(48px, 6vw, 80px)',
              color: 'hsl(var(--foreground))',
            }}
          >
            {product.name}
          </h1>

          {/* Price */}
          <div className="flex items-baseline gap-4 mb-12">
            <span
              style={{
                fontFamily: '"Manrope", sans-serif',
                fontSize: '24px',
                fontWeight: 500,
                color: 'hsl(var(--foreground))',
              }}
            >
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span
                className="line-through"
                style={{
                  fontFamily: '"Manrope", sans-serif',
                  fontSize: '16px',
                  color: 'hsl(var(--muted-foreground))',
                  opacity: 0.5,
                }}
              >
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <span className="saw-rule" />

          {/* Description */}
          <p
            className="mt-12 mb-12 leading-relaxed max-w-lg"
            style={{
              fontFamily: '"Manrope", sans-serif',
              fontSize: '15px',
              fontWeight: 300,
              color: 'hsl(var(--muted-foreground))',
            }}
          >
            {product.description ||
              'Crafted in counted runs from the finest natural fibers, this piece is composed by hand at the atelier. Each garment is finished with a gold-threaded hem — the signature of the curator.'}
          </p>

          {/* Sizes */}
          {product.variants?.sizes && product.variants.sizes.length > 0 && (
            <div className="mb-10">
              <DetailLabel>Size</DetailLabel>
              <div className="flex flex-wrap gap-3">
                {product.variants.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    style={{
                      padding: '14px 24px',
                      fontFamily: '"Montserrat", sans-serif',
                      fontSize: '11px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.2em',
                      color: size === s ? '#ffffff' : 'hsl(var(--foreground))',
                      backgroundColor: size === s ? 'hsl(var(--primary))' : 'transparent',
                      border: '1px solid hsl(var(--border) / 0.5)',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Colors */}
          {product.variants?.colors && product.variants.colors.length > 0 && (
            <div className="mb-10">
              <DetailLabel>Color — {color}</DetailLabel>
              <div className="flex flex-wrap gap-3">
                {product.variants.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c.name)}
                    aria-label={c.name}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      backgroundColor: c.hex,
                      border:
                        color === c.name
                          ? '2px solid hsl(var(--primary))'
                          : '1px solid hsl(var(--border) / 0.5)',
                      outline: color === c.name ? '2px solid hsl(var(--background))' : 'none',
                      outlineOffset: '-4px',
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quantity + Add to Cart */}
          <div className="flex items-stretch gap-4 mb-16">
            <div
              className="flex items-center"
              style={{ border: '1px solid hsl(var(--border) / 0.5)' }}
            >
              <button
                type="button"
                onClick={() => setQty(Math.max(1, qty - 1))}
                style={{
                  width: '48px',
                  height: '60px',
                  fontFamily: '"Manrope", sans-serif',
                  fontSize: '18px',
                  color: 'hsl(var(--foreground))',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                }}
              >
                −
              </button>
              <span
                style={{
                  width: '40px',
                  textAlign: 'center',
                  fontFamily: '"Manrope", sans-serif',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'hsl(var(--foreground))',
                }}
              >
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty(qty + 1)}
                style={{
                  width: '48px',
                  height: '60px',
                  fontFamily: '"Manrope", sans-serif',
                  fontSize: '18px',
                  color: 'hsl(var(--foreground))',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                }}
              >
                +
              </button>
            </div>
            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 transition-opacity hover:opacity-90"
              style={{
                backgroundColor: added ? 'hsl(var(--secondary))' : 'hsl(var(--primary))',
                color: '#ffffff',
                fontFamily: '"Montserrat", sans-serif',
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.3em',
                cursor: 'pointer',
              }}
            >
              {added ? 'Added to Bag' : 'Add to Bag'}
            </button>
          </div>

          {/* Crafted From */}
          <div className="mb-12">
            <SectionHeader>Crafted From</SectionHeader>
            <div className="grid grid-cols-3 gap-8 mt-8">
              {[
                { label: 'Origin', value: 'Cairo' },
                { label: 'Material', value: 'Cashmere' },
                { label: 'Edition', value: 'Limited' },
              ].map((f) => (
                <div key={f.label}>
                  <DetailLabel>{f.label}</DetailLabel>
                  <p
                    style={{
                      fontFamily: '"Noto Serif", serif',
                      fontStyle: 'italic',
                      fontSize: '20px',
                      color: 'hsl(var(--foreground))',
                    }}
                  >
                    {f.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Related products */}
          {related.length > 0 && (
            <div className="mt-20">
              <SectionHeader>You May Also Edit</SectionHeader>
              <div className="grid grid-cols-2 gap-6 mt-8">
                {related.slice(0, 2).map((r) => (
                  <a
                    key={r.id}
                    href={`/product/${r.id}`}
                    className="group block no-underline"
                    style={{ color: 'hsl(var(--foreground))' }}
                  >
                    <div
                      className="overflow-hidden mb-3"
                      style={{
                        aspectRatio: '4/5',
                        backgroundColor: 'hsl(40 15% 93%)',
                      }}
                    >
                      {r.images?.[0] && (
                        <img
                          src={r.images[0]}
                          alt={r.name}
                          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                          loading="lazy"
                        />
                      )}
                    </div>
                    <h4
                      style={{
                        fontFamily: '"Noto Serif", serif',
                        fontStyle: 'italic',
                        fontSize: '16px',
                        color: 'hsl(var(--primary))',
                        marginBottom: '2px',
                      }}
                    >
                      {r.name}
                    </h4>
                    <span
                      style={{
                        fontFamily: '"Manrope", sans-serif',
                        fontSize: '12px',
                        color: 'hsl(var(--foreground))',
                      }}
                    >
                      {formatPrice(r.price)}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

const DetailLabel = ({ children }: { children: React.ReactNode }) => (
  <span
    className="block mb-3"
    style={{
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '10px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.3em',
      color: 'hsl(var(--muted-foreground))',
    }}
  >
    {children}
  </span>
);

const SectionHeader = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-4">
    <span
      style={{
        display: 'inline-block',
        height: '1px',
        width: '32px',
        backgroundColor: 'hsl(var(--accent))',
      }}
    />
    <span
      style={{
        fontFamily: '"Montserrat", sans-serif',
        fontSize: '10px',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.3em',
        color: 'hsl(var(--primary))',
      }}
    >
      {children}
    </span>
  </div>
);

export default ProductDetailPage;
