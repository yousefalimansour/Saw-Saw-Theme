/**
 * Saw Saw ProductsPage — "Summer Atelier"
 *
 * Editorial collection page based on the Gilded Curator design spec:
 *   - Massive serif "SUMMER ATELIER" headline
 *   - Filters bar (right-aligned label + counter)
 *   - Sidebar (left): Collection list, Sizing chips, Curator's Note card
 *   - Asymmetric grid (right): product cards interleaved with editorial promo
 *     blocks ("The Artisan Way", "Sold Out Soon" hero card)
 *   - Pagination footer
 *
 * The override is presentational. The host storefront passes a flat data
 * bag with `products`, `categories`, the active category id, and search
 * setters so the UI is fully interactive without importing host contexts.
 */

import { Fragment, useState } from 'react';

interface ProductLite {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  isNew?: boolean;
}

interface CategoryLite {
  id: string;
  name: string;
}

interface ProductsData {
  products: ProductLite[];
  allProducts: ProductLite[];
  categories: CategoryLite[];
  activeCategoryId: string;
  search: string;
  sort: string;
  setSearch: (v: string) => void;
  setSort: (v: string) => void;
  setCategory: (id: string) => void;
}

interface ProductsPageProps {
  data?: ProductsData;
}

const SIZINGS = ['Petit', 'Standard', 'Oversized', 'Tailored'];

const ProductsPage = ({ data }: ProductsPageProps) => {
  const d: ProductsData = data ?? {
    products: [],
    allProducts: [],
    categories: [],
    activeCategoryId: '',
    search: '',
    sort: 'default',
    setSearch: () => {},
    setSort: () => {},
    setCategory: () => {},
  };

  const [activeSizing, setActiveSizing] = useState('Standard');

  const formatPrice = (cents: number) =>
    `$${(cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <div
      className="w-full"
      dir="ltr"
      style={{
        backgroundColor: 'hsl(var(--background))',
        minHeight: '100vh',
        paddingTop: '120px',
        paddingBottom: '120px',
      }}
    >
      <div className="max-w-7xl mx-auto px-8">
        {/* ── Editorial title ─────────────────────────────────── */}
        <div className="mb-12">
          <h1
            className="leading-[0.9] mb-8"
            style={{
              fontFamily: '"Noto Serif", serif',
              fontWeight: 400,
              fontSize: 'clamp(64px, 12vw, 144px)',
              color: 'hsl(var(--foreground))',
              textTransform: 'uppercase',
              letterSpacing: '-0.02em',
            }}
          >
            Summer
            <br />
            Atelier
          </h1>
          <p
            className="max-w-md"
            style={{
              fontFamily: '"Manrope", sans-serif',
              fontSize: '15px',
              lineHeight: 1.7,
              color: 'hsl(var(--muted-foreground))',
              fontWeight: 300,
            }}
          >
            Discover a collection curated for the intentional modernist. Sharp silhouettes, tonal prestige,
            and the enduring luxury of silence.
          </p>
        </div>

        {/* ── Filters bar ─────────────────────────────────────── */}
        <div
          className="flex items-center justify-end gap-6 pb-4 mb-12"
          style={{ borderBottom: '1px solid hsl(var(--border) / 0.4)' }}
        >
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
            Filters
          </span>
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
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.25em',
              color: 'hsl(var(--muted-foreground))',
            }}
          >
            {String(d.products.length).padStart(2, '0')} / {String(d.allProducts.length || d.categories.length || 12).padStart(2, '0')} Items
          </span>
        </div>

        {/* ── Sidebar + grid layout ────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* SIDEBAR — 3/12 */}
          <aside className="lg:col-span-3 flex flex-col gap-12">
            {/* Collection list */}
            <div>
              <SidebarLabel>Collection</SidebarLabel>
              <ul className="space-y-3">
                <SidebarLink
                  label="All Apparel"
                  count={d.allProducts.length}
                  active={!d.activeCategoryId}
                  onClick={() => d.setCategory('')}
                />
                {d.categories.map((cat) => (
                  <SidebarLink
                    key={cat.id}
                    label={cat.name}
                    count={d.allProducts.filter((p) => p.category === cat.id).length}
                    active={d.activeCategoryId === cat.id}
                    onClick={() => d.setCategory(cat.id)}
                  />
                ))}
              </ul>
            </div>

            {/* Sizing */}
            <div>
              <SidebarLabel>Sizing</SidebarLabel>
              <div className="grid grid-cols-2 gap-2">
                {SIZINGS.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setActiveSizing(size)}
                    className="transition-all"
                    style={{
                      padding: '14px 8px',
                      fontFamily: '"Montserrat", sans-serif',
                      fontSize: '10px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.2em',
                      color: activeSizing === size ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
                      backgroundColor: activeSizing === size ? 'hsl(var(--accent) / 0.2)' : 'transparent',
                      border: '1px solid hsl(var(--border) / 0.5)',
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Curator's note */}
            <div
              style={{
                backgroundColor: 'hsl(40 15% 92%)',
                padding: '24px',
              }}
            >
              <p
                style={{
                  fontFamily: '"Noto Serif", serif',
                  fontStyle: 'italic',
                  fontSize: '13px',
                  color: 'hsl(var(--muted-foreground))',
                  marginBottom: '8px',
                }}
              >
                Curator&apos;s Note:
              </p>
              <p
                style={{
                  fontFamily: '"Manrope", sans-serif',
                  fontSize: '12px',
                  color: 'hsl(var(--muted-foreground))',
                  lineHeight: 1.6,
                }}
              >
                Each piece is produced in limited quantities to ensure exclusivity and reduce waste.
              </p>
            </div>
          </aside>

          {/* GRID — 9/12 */}
          <div className="lg:col-span-9">
            {d.products.length === 0 ? (
              <div className="text-center py-32">
                <p
                  style={{
                    fontFamily: '"Noto Serif", serif',
                    fontStyle: 'italic',
                    fontSize: '24px',
                    color: 'hsl(var(--muted-foreground))',
                    marginBottom: '8px',
                  }}
                >
                  Nothing matches your edit.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    d.setCategory('');
                    d.setSearch('');
                  }}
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
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {d.products.map((p, idx) => {
                  // Inject editorial blocks at fixed positions to break the grid
                  const inject: React.ReactNode[] = [];
                  if (idx === 1) {
                    inject.push(
                      <EditorialPromo
                        key={`promo-${p.id}`}
                        kicker="The Artisan Way"
                        title="Crafted for the Eternal Wardrobe"
                        cta="Learn More"
                      />
                    );
                  }
                  if (idx === 2) {
                    inject.push(
                      <SoldOutHero
                        key={`soldout-${p.id}`}
                        product={p}
                        formatPrice={formatPrice}
                      />
                    );
                  }
                  return (
                    <Fragment key={p.id}>
                      <ProductCardEditorial product={p} formatPrice={formatPrice} />
                      {inject}
                    </Fragment>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {d.products.length > 0 && (
              <div className="flex items-center justify-center gap-12 mt-20 pt-12">
                <PaginationButton direction="prev">Previous</PaginationButton>
                <div className="flex items-center gap-3">
                  <span
                    style={{
                      fontFamily: '"Noto Serif", serif',
                      fontSize: '20px',
                      color: 'hsl(var(--primary))',
                    }}
                  >
                    01
                  </span>
                  <span
                    style={{
                      display: 'inline-block',
                      width: '32px',
                      height: '1px',
                      backgroundColor: 'hsl(var(--accent))',
                    }}
                  />
                  <span
                    style={{
                      fontFamily: '"Noto Serif", serif',
                      fontSize: '14px',
                      color: 'hsl(var(--muted-foreground))',
                    }}
                  >
                    05
                  </span>
                </div>
                <PaginationButton direction="next">Next</PaginationButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ── Sub-components ────────────────────────────────────────────

const SidebarLabel = ({ children }: { children: React.ReactNode }) => (
  <h3
    className="mb-5"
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
  </h3>
);

const SidebarLink = ({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) => (
  <li>
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center justify-between transition-colors hover:opacity-80"
      style={{
        fontFamily: '"Manrope", sans-serif',
        fontSize: '14px',
        color: active ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))',
        fontWeight: active ? 600 : 400,
        textDecoration: active ? 'underline' : 'none',
        textUnderlineOffset: '4px',
        textDecorationColor: 'hsl(var(--primary))',
        padding: '4px 0',
      }}
    >
      <span>{label}</span>
      <span
        style={{
          fontFamily: '"Montserrat", sans-serif',
          fontSize: '10px',
          color: 'hsl(var(--muted-foreground))',
          letterSpacing: '0.05em',
        }}
      >
        {count}
      </span>
    </button>
  </li>
);

const ProductCardEditorial = ({
  product,
  formatPrice,
}: {
  product: ProductLite;
  formatPrice: (n: number) => string;
}) => {
  const img = product.images?.[0] ?? '';
  return (
    <a
      href={`/product/${product.id}`}
      className="group block no-underline"
      style={{ color: 'hsl(var(--foreground))' }}
    >
      <div
        className="relative overflow-hidden mb-5"
        style={{
          aspectRatio: '4/5',
          backgroundColor: 'hsl(40 15% 93%)',
        }}
      >
        {product.isNew && (
          <span
            className="absolute top-4 left-4 z-10 px-3 py-1.5"
            style={{
              backgroundColor: '#ffffff',
              fontFamily: '"Montserrat", sans-serif',
              fontSize: '9px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.25em',
              color: 'hsl(var(--foreground))',
            }}
          >
            New Arrival
          </span>
        )}
        {img ? (
          <img
            src={img}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            loading="lazy"
          />
        ) : null}
      </div>
      <h3
        className="mb-1"
        style={{
          fontFamily: '"Noto Serif", serif',
          fontStyle: 'italic',
          fontWeight: 400,
          fontSize: '20px',
          color: 'hsl(var(--primary))',
        }}
      >
        {product.name}
      </h3>
      <div
        style={{
          fontFamily: '"Manrope", sans-serif',
          fontSize: '14px',
          color: 'hsl(var(--foreground))',
          fontWeight: 500,
        }}
      >
        {formatPrice(product.price)}
      </div>
    </a>
  );
};

const EditorialPromo = ({
  kicker,
  title,
  cta,
}: {
  kicker: string;
  title: string;
  cta: string;
}) => (
  <div
    className="flex flex-col justify-between p-8"
    style={{
      backgroundColor: 'hsl(80 30% 88%)',
      aspectRatio: '4/5',
    }}
  >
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
      {kicker}
    </span>
    <div>
      <h4
        className="mb-6"
        style={{
          fontFamily: '"Noto Serif", serif',
          fontStyle: 'italic',
          fontSize: '32px',
          lineHeight: 1.1,
          color: 'hsl(var(--foreground))',
        }}
      >
        {title}
      </h4>
      <a
        href="#"
        className="inline-block no-underline"
        style={{
          fontFamily: '"Montserrat", sans-serif',
          fontSize: '10px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.25em',
          color: 'hsl(var(--primary))',
          borderBottom: '1px solid hsl(var(--primary))',
          paddingBottom: '4px',
        }}
      >
        {cta}
      </a>
    </div>
  </div>
);

const SoldOutHero = ({
  product,
  formatPrice,
}: {
  product: ProductLite;
  formatPrice: (n: number) => string;
}) => {
  const img = product.images?.[0] ?? '';
  return (
    <a
      href={`/product/${product.id}`}
      className="group block relative overflow-hidden no-underline"
      style={{
        aspectRatio: '4/5',
        backgroundColor: '#0a0a08',
      }}
    >
      {img ? (
        <img
          src={img}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-1000 ease-out group-hover:scale-105"
          loading="lazy"
        />
      ) : null}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.3)' }} />
      <span
        className="absolute top-4 left-4 px-3 py-1.5 z-10"
        style={{
          backgroundColor: '#c9302c',
          fontFamily: '"Montserrat", sans-serif',
          fontSize: '9px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.25em',
          color: '#ffffff',
        }}
      >
        Sold Out Soon
      </span>
      <div className="absolute inset-x-0 bottom-0 p-6 z-10">
        <h3
          style={{
            fontFamily: '"Noto Serif", serif',
            fontStyle: 'italic',
            fontSize: '22px',
            color: '#b1a670',
            marginBottom: '4px',
          }}
        >
          {product.name}
        </h3>
        <div
          style={{
            fontFamily: '"Manrope", sans-serif',
            fontSize: '13px',
            color: '#ffffff',
          }}
        >
          {formatPrice(product.price)}
        </div>
      </div>
    </a>
  );
};

const PaginationButton = ({
  direction,
  children,
}: {
  direction: 'prev' | 'next';
  children: React.ReactNode;
}) => (
  <button
    type="button"
    className="flex items-center gap-3 transition-opacity hover:opacity-70"
    style={{
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '10px',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.3em',
      color: 'hsl(var(--muted-foreground))',
    }}
  >
    {direction === 'prev' && (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
    )}
    {children}
    {direction === 'next' && (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    )}
  </button>
);

export default ProductsPage;
