/**
 * Saw Saw CartDrawer — line-only editorial drawer
 *
 * Slides in from the right (LTR convention). Uses the Gilded Curator
 * spec's "no-box" inputs and razor-sharp edges. Receives the cart
 * state from the host storefront via the `data` prop bag (items,
 * setIsOpen, removeItem, updateQuantity, totals).
 */

interface CartItem {
  product: {
    id: string;
    name: string;
    price: number;
    images: string[];
  };
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

interface CartData {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  removeItem: (productId: string, size?: string, color?: string) => void;
  updateQuantity: (productId: string, qty: number, size?: string, color?: string) => void;
}

interface CartDrawerProps {
  data?: CartData;
}

const CartDrawer = ({ data }: CartDrawerProps) => {
  const d = data;
  if (!d || !d.isOpen) return null;

  const formatPrice = (cents: number) =>
    `$${(cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <>
      {/* Overlay */}
      <button
        type="button"
        aria-label="Close cart"
        onClick={() => d.setIsOpen(false)}
        className="fixed inset-0 z-50"
        style={{
          backgroundColor: 'rgba(28, 28, 24, 0.4)',
          backdropFilter: 'blur(2px)',
          WebkitBackdropFilter: 'blur(2px)',
          border: 'none',
          cursor: 'default',
        }}
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        dir="ltr"
        className="fixed top-0 right-0 h-full z-50 flex flex-col"
        style={{
          width: '100%',
          maxWidth: '440px',
          backgroundColor: 'hsl(var(--background))',
          borderLeft: '1px solid hsl(var(--border) / 0.4)',
        }}
      >
        {/* Header */}
        <div
          className="px-8 py-6 flex items-center justify-between"
          style={{ borderBottom: '1px solid hsl(var(--border) / 0.4)' }}
        >
          <div>
            <span
              className="block mb-1"
              style={{
                fontFamily: '"Montserrat", sans-serif',
                fontSize: '10px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.3em',
                color: 'hsl(var(--primary))',
              }}
            >
              The Bag
            </span>
            <span
              style={{
                fontFamily: '"Manrope", sans-serif',
                fontSize: '12px',
                color: 'hsl(var(--muted-foreground))',
              }}
            >
              {d.totalItems} {d.totalItems === 1 ? 'piece' : 'pieces'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => d.setIsOpen(false)}
            aria-label="Close"
            style={{
              width: '40px',
              height: '40px',
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'hsl(var(--foreground))',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {d.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <p
                className="mb-4"
                style={{
                  fontFamily: '"Noto Serif", serif',
                  fontStyle: 'italic',
                  fontSize: '24px',
                  color: 'hsl(var(--muted-foreground))',
                }}
              >
                Your bag is empty.
              </p>
              <button
                type="button"
                onClick={() => d.setIsOpen(false)}
                style={{
                  fontFamily: '"Montserrat", sans-serif',
                  fontSize: '10px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.3em',
                  color: 'hsl(var(--primary))',
                  borderBottom: '1px solid hsl(var(--primary))',
                  paddingBottom: '4px',
                  background: 'transparent',
                  border: 'none',
                  borderBottomWidth: '1px',
                  borderBottomStyle: 'solid',
                  borderBottomColor: 'hsl(var(--primary))',
                  cursor: 'pointer',
                }}
              >
                Continue Editing
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-8">
              {d.items.map((item) => {
                const key = `${item.product.id}-${item.selectedSize ?? ''}-${item.selectedColor ?? ''}`;
                return (
                  <li
                    key={key}
                    className="flex gap-5 pb-8"
                    style={{ borderBottom: '1px solid hsl(var(--border) / 0.3)' }}
                  >
                    <a
                      href={`/product/${item.product.id}`}
                      onClick={() => d.setIsOpen(false)}
                      className="block overflow-hidden shrink-0"
                      style={{
                        width: '88px',
                        height: '110px',
                        backgroundColor: 'hsl(40 15% 93%)',
                      }}
                    >
                      {item.product.images?.[0] && (
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      )}
                    </a>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h3
                          className="mb-1"
                          style={{
                            fontFamily: '"Noto Serif", serif',
                            fontStyle: 'italic',
                            fontSize: '17px',
                            color: 'hsl(var(--primary))',
                            lineHeight: 1.2,
                          }}
                        >
                          {item.product.name}
                        </h3>
                        {(item.selectedSize || item.selectedColor) && (
                          <p
                            style={{
                              fontFamily: '"Montserrat", sans-serif',
                              fontSize: '9px',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                              letterSpacing: '0.2em',
                              color: 'hsl(var(--muted-foreground))',
                            }}
                          >
                            {item.selectedSize ?? ''}
                            {item.selectedSize && item.selectedColor ? ' · ' : ''}
                            {item.selectedColor ?? ''}
                          </p>
                        )}
                        <p
                          className="mt-2"
                          style={{
                            fontFamily: '"Manrope", sans-serif',
                            fontSize: '13px',
                            fontWeight: 500,
                            color: 'hsl(var(--foreground))',
                          }}
                        >
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div
                          className="flex items-center"
                          style={{ border: '1px solid hsl(var(--border) / 0.5)' }}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              d.updateQuantity(item.product.id, item.quantity - 1, item.selectedSize, item.selectedColor)
                            }
                            aria-label="Decrease quantity"
                            style={{
                              width: '28px',
                              height: '28px',
                              background: 'transparent',
                              border: 'none',
                              fontSize: '14px',
                              color: 'hsl(var(--foreground))',
                              cursor: 'pointer',
                            }}
                          >
                            −
                          </button>
                          <span
                            style={{
                              width: '28px',
                              textAlign: 'center',
                              fontFamily: '"Manrope", sans-serif',
                              fontSize: '11px',
                              color: 'hsl(var(--foreground))',
                            }}
                          >
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              d.updateQuantity(item.product.id, item.quantity + 1, item.selectedSize, item.selectedColor)
                            }
                            aria-label="Increase quantity"
                            style={{
                              width: '28px',
                              height: '28px',
                              background: 'transparent',
                              border: 'none',
                              fontSize: '14px',
                              color: 'hsl(var(--foreground))',
                              cursor: 'pointer',
                            }}
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => d.removeItem(item.product.id, item.selectedSize, item.selectedColor)}
                          style={{
                            fontFamily: '"Montserrat", sans-serif',
                            fontSize: '9px',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.2em',
                            color: 'hsl(var(--muted-foreground))',
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {d.items.length > 0 && (
          <div
            className="px-8 py-6"
            style={{ borderTop: '1px solid hsl(var(--border) / 0.4)' }}
          >
            <div className="flex items-baseline justify-between mb-6">
              <span
                style={{
                  fontFamily: '"Montserrat", sans-serif',
                  fontSize: '10px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.3em',
                  color: 'hsl(var(--muted-foreground))',
                }}
              >
                Subtotal
              </span>
              <span
                style={{
                  fontFamily: '"Noto Serif", serif',
                  fontSize: '24px',
                  color: 'hsl(var(--foreground))',
                }}
              >
                {formatPrice(d.totalPrice)}
              </span>
            </div>
            <a
              href="/checkout"
              onClick={() => d.setIsOpen(false)}
              className="block text-center no-underline transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'hsl(var(--primary))',
                color: '#ffffff',
                padding: '18px 0',
                fontFamily: '"Montserrat", sans-serif',
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.3em',
                marginBottom: '12px',
              }}
            >
              Proceed to Checkout
            </a>
            <button
              type="button"
              onClick={() => d.setIsOpen(false)}
              className="w-full transition-opacity hover:opacity-70"
              style={{
                fontFamily: '"Montserrat", sans-serif',
                fontSize: '10px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.25em',
                color: 'hsl(var(--muted-foreground))',
                background: 'transparent',
                border: 'none',
                padding: '8px 0',
                cursor: 'pointer',
              }}
            >
              Continue Editing
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
