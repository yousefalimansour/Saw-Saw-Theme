/**
 * Saw Saw ContactPage — "Contact the Atelier"
 *
 * Editorial split-screen contact layout based on the Gilded Curator
 * design spec. Two columns on desktop:
 *
 *   LEFT  — title block + physical address + correspondence + social
 *   RIGHT — soft surface card with line-only inputs and a gold submit button
 *
 * The override is purely presentational — it receives a flat `data` bag
 * from the storefront's ProductsPage view (whatsapp number, store name,
 * email, instagram). It never imports from the host app.
 */

import { useState } from 'react';

interface ContactData {
  storeName: string;
  storeDescription: string;
  whatsapp: string;
  whatsappFormatted: string;
  email: string;
  instagram: string;
}

interface ContactPageProps {
  data?: ContactData;
}

const ContactPage = ({ data }: ContactPageProps) => {
  const d: ContactData = data ?? {
    storeName: 'The Gilded Curator',
    storeDescription: '',
    whatsapp: '201234567890',
    whatsappFormatted: '+20 2 2345 6789',
    email: 'atelier@thegildedcurator.com',
    instagram: '@thegildedcurator',
  };

  const [form, setForm] = useState({ name: '', email: '', subject: 'general', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Real submit lives in the storefront — this preview just toggles UI.
    setSubmitted(true);
  };

  return (
    <div
      className="w-full"
      dir="ltr"
      style={{
        backgroundColor: 'hsl(var(--background))',
        minHeight: '100vh',
        paddingTop: '120px',
        paddingBottom: '96px',
      }}
    >
      <div className="max-w-7xl mx-auto px-8">
        {/* ── Title block ─────────────────────────────────────── */}
        <div className="mb-20">
          <h1
            className="leading-[1.05] mb-6"
            style={{
              fontFamily: '"Noto Serif", serif',
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: 'clamp(48px, 8vw, 96px)',
              color: 'hsl(var(--foreground))',
            }}
          >
            Contact the Atelier
          </h1>
          <p
            className="max-w-2xl"
            style={{
              fontFamily: '"Montserrat", sans-serif',
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.25em',
              color: 'hsl(var(--muted-foreground))',
              lineHeight: 2,
            }}
          >
            For inquiries regarding bespoke tailoring, private viewings, and personal curation services.
          </p>
        </div>

        {/* ── Two-column 5/7 split ─────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* LEFT — physical info, 5/12 */}
          <div className="lg:col-span-5">
            <SectionLabel text="The Physical Space" />
            <p
              className="mt-6 mb-12"
              style={{
                fontFamily: '"Noto Serif", serif',
                fontSize: '24px',
                lineHeight: 1.5,
                color: 'hsl(var(--foreground))',
              }}
            >
              42 Rue El-Horreya,
              <br />
              Heliopolis, Cairo,
              <br />
              Egypt
            </p>

            <SectionLabel text="Direct Correspondence" />
            <div className="mt-6 mb-12 space-y-6">
              <div>
                <DetailLabel>Customer Care</DetailLabel>
                <a
                  href={`mailto:${d.email}`}
                  className="block mt-1 no-underline transition-opacity hover:opacity-70"
                  style={{
                    fontFamily: '"Manrope", sans-serif',
                    fontSize: '17px',
                    color: 'hsl(var(--foreground))',
                    borderBottom: '1px solid hsl(var(--primary))',
                    paddingBottom: '4px',
                    width: 'fit-content',
                  }}
                >
                  {d.email}
                </a>
              </div>
              <div>
                <DetailLabel>Concierge Line</DetailLabel>
                <a
                  href={`tel:+${d.whatsapp}`}
                  className="block mt-1 no-underline"
                  style={{
                    fontFamily: '"Manrope", sans-serif',
                    fontSize: '17px',
                    color: 'hsl(var(--foreground))',
                  }}
                >
                  {d.whatsappFormatted}
                </a>
              </div>
            </div>

            <SectionLabel text="Digital Presence" />
            <div className="mt-6 flex items-center gap-8">
              <a
                href={`https://instagram.com/${d.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 no-underline transition-opacity hover:opacity-70"
                style={{ color: 'hsl(var(--primary))' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                <span
                  style={{
                    fontFamily: '"Montserrat", sans-serif',
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.25em',
                  }}
                >
                  Instagram
                </span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 no-underline transition-opacity hover:opacity-70"
                style={{ color: 'hsl(var(--primary))' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 12a9 9 0 1 1-9-9c2 0 4 0.5 5 2v5h-4" />
                </svg>
                <span
                  style={{
                    fontFamily: '"Montserrat", sans-serif',
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.25em',
                  }}
                >
                  TikTok
                </span>
              </a>
            </div>
          </div>

          {/* RIGHT — form on a soft surface card, 7/12 */}
          <div className="lg:col-span-7">
            <div
              className="p-12"
              style={{
                backgroundColor: 'hsl(40 15% 92%)',
              }}
            >
              {submitted ? (
                <div className="text-center py-20">
                  <p
                    style={{
                      fontFamily: '"Noto Serif", serif',
                      fontStyle: 'italic',
                      fontSize: '32px',
                      color: 'hsl(var(--foreground))',
                      marginBottom: '16px',
                    }}
                  >
                    Thank you.
                  </p>
                  <p
                    style={{
                      fontFamily: '"Manrope", sans-serif',
                      fontSize: '14px',
                      color: 'hsl(var(--muted-foreground))',
                    }}
                  >
                    The atelier will respond within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                      label="Your Name"
                      placeholder="Alexandra Vance"
                      value={form.name}
                      onChange={(v) => setForm({ ...form, name: v })}
                    />
                    <FormField
                      label="Email Address"
                      type="email"
                      placeholder="av@curator.com"
                      value={form.email}
                      onChange={(v) => setForm({ ...form, email: v })}
                    />
                  </div>

                  <FormSelect
                    label="Subject of Inquiry"
                    value={form.subject}
                    onChange={(v) => setForm({ ...form, subject: v })}
                    options={[
                      { value: 'general', label: 'General Inquiry' },
                      { value: 'bespoke', label: 'Bespoke Tailoring' },
                      { value: 'viewing', label: 'Private Viewing' },
                      { value: 'press', label: 'Press' },
                    ]}
                  />

                  <FormField
                    label="Your Message"
                    placeholder="How may the atelier assist you?"
                    value={form.message}
                    onChange={(v) => setForm({ ...form, message: v })}
                    multiline
                  />

                  <button
                    type="submit"
                    className="self-start px-16 py-5 transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'hsl(var(--primary))',
                      color: '#ffffff',
                      fontFamily: '"Montserrat", sans-serif',
                      fontSize: '11px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.3em',
                    }}
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* ── Bottom strip ─────────────────────────────────────── */}
        <div
          className="mt-24 pt-8 flex items-center justify-between"
          style={{ borderTop: '1px solid hsl(var(--border) / 0.4)' }}
        >
          <p
            style={{
              fontFamily: '"Montserrat", sans-serif',
              fontSize: '10px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.25em',
              color: 'hsl(var(--muted-foreground))',
              lineHeight: 1.8,
            }}
          >
            Established MMXXIV
            <br />
            Cairo · Paris · London
          </p>
          <p
            style={{
              fontFamily: '"Noto Serif", serif',
              fontStyle: 'italic',
              fontSize: '64px',
              color: 'hsl(var(--accent) / 0.4)',
              lineHeight: 1,
            }}
          >
            G.C.
          </p>
        </div>
      </div>
    </div>
  );
};

// ── Reusable bits ─────────────────────────────────────────────

const SectionLabel = ({ text }: { text: string }) => (
  <div className="flex items-center gap-4">
    <span
      style={{
        display: 'block',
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
      {text}
    </span>
  </div>
);

const DetailLabel = ({ children }: { children: React.ReactNode }) => (
  <span
    style={{
      display: 'block',
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '10px',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.25em',
      color: 'hsl(var(--muted-foreground))',
      marginBottom: '4px',
    }}
  >
    {children}
  </span>
);

const FormField = ({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  multiline?: boolean;
}) => (
  <label className="flex flex-col gap-3">
    <DetailLabel>{label}</DetailLabel>
    {multiline ? (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className="saw-input-line"
        style={{
          resize: 'vertical',
          minHeight: '100px',
          fontFamily: '"Manrope", sans-serif',
          fontSize: '14px',
        }}
      />
    ) : (
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="saw-input-line"
        style={{
          fontFamily: '"Manrope", sans-serif',
          fontSize: '15px',
        }}
      />
    )}
  </label>
);

const FormSelect = ({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: Array<{ value: string; label: string }>;
}) => (
  <label className="flex flex-col gap-3">
    <DetailLabel>{label}</DetailLabel>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="saw-input-line"
      style={{
        fontFamily: '"Manrope", sans-serif',
        fontSize: '15px',
        appearance: 'none',
        WebkitAppearance: 'none',
        cursor: 'pointer',
      }}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </label>
);

export default ContactPage;
