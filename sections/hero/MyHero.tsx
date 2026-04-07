/**
 * Saw Saw Hero — Ported exactly from screen-prototype-app Home.tsx
 *
 * Full-page layout with 4 sections:
 * 1. Hero with parallax background and "The New Empire" headline
 * 2. "New Classic Pullover" split image + text with text-fill-reveal effect
 * 3. "Curated Verticals" 3-column category grid with hover overlay
 * 4. "Social Echoes" 5-column Instagram grid
 */

interface SectionComponentProps {
  section: { id: string; type: string; settings: Record<string, any> };
  sectionIndex: number;
}

const HERO_BG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvSQrfGddVfQHqiRMHRbb8mSQfE-CVfLCHLjV8GvAy0mTv65l8v-t0zUj9Bg8zaCS2l6ndO7S5HZkEJX9exvM6A0H0lkAWZwpqlT1uUOkV7BG1TK6g1BAkt28Mq1SKT3uJyE-PcsSiS0qjsF3T3Ov3UipZselkSgUDLvnwJZQWQiwSmpyFi9idUP5ltTcB1gxN3s9UcU5W8L3CjcAKgBT1D9i5R09swuYPyjLHmzcpjTLrohsAbeVBMEOaoaJc6JnMfXTAHnZdTDI';
const PULLOVER_IMG = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAIxg34lcfRlvs_mO_JC4f8JPsu1zXzXnc34MTBb2NimGVSbbCPEBUcKAKu1t03pDO2zxt9HY7DYXwHHvwS3aU-FHouBixquLx5q6_bIWG2txn-nkTu5S5Zs2QLKCiwUyCj2peSABBxTd_QsIbTYgQxN-CGL42L-MFCr8o1dX_PhraAOAN1yjMqBFevWQLKZ_7rE51igOitI-JmDVn_FIQ9yVET7A7I51QwFOMB1CqAvQZ-_fArUudqrP5FWlFNy5QeDfC66Ts83pI';
const CAT_ATELIER = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTU1shbe-Jmq8mpub3ClVBZtN3eND_4MjeTkXud_pYrR5FshWGBmKP9XmU_kvA2d4URoGUMftysLyQav8wX41rgoWCA5k33Oixf1e48QL84y0mImUv5VRw5N5jCNbzm0RjtIwuJwILrn_Jl35nO-nKKXvJkzwByR6eSTSGRcjlVr3ca3Prf7GA2-8m0KWP9cGY54f8wdih4EvJskAfkwRJbcXRM0jKkkl6kCWav2lu7EsvVFfyCnE7Kp_tJNStBsNqrt7R1SBCtec';
const CAT_EMPIRE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuApzDulbeClbDWMRHgd2fi4mnAPw3gMq4xBsfDPlU4C4TG3OaOt8-CXWWIwaVVRxY3ewRlK6fSqUi_tiYxU9DzILHtBKCN9L66gyl3woq-sP81_WaQNLlnDlW5OmKH24xxtf6gvhnMik8xMmIx_loWTcXykoNjj_4ZoXywVouEPpLcmxFtx4-5mOM3B-Af2bE8SFu73ztAxpclu1QjeBLH8H54wfo-_NHwg0yp0PDLUgpCqKULgyy3k_lXvkehGTntwvXzCMCS4BlQ';
const CAT_GILDED = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAD7fRx1f1Mytcp8vBWSQvzouV5aheBgm0DMh_mReLlgThZKzP-_ebAqP-gtZZZRVyc04XoaJs12Mf_vJz31vJyUQG3Px8SVEvVZYk0nKYa-K-pTUAAPYaCuuZVYDkMZRyxq3ZwGu_b2ynXVcIr6iKJ3vxzbSgC6GvFMPLeKHA7RXW68oVOVcOfch7Ot0dZXCNVAwY08-So-wvKNK-k94foXGBPTTLwtSFcd0MHmIIG1M1HhwDETWVsTcwnCMVMS5V4MzqyPcQC-1w';
const SOCIAL_IMGS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDO4TSWcIhmZTCpzcHnveSpK0tE9dkeSj1pXZPM7mCGhdcgqAHFHK1gmvQcvV9Cpo79PxPzwrTkk3aMAwGntkznKXq2Y3C2fLe0TW74GPaP_T-y3VaGU8x2SDVuOgQXPsSgpRPwU5UfPhPB3QG7lu0Eait-zT4vO8Kpi1xoCkFTrupoJtls5C_CfbH_ieAIU-W1tBl8hYnLMS1w8yguNt4mcEC7G7i02d7X6v2eJau-G4zlyQUuQm1tS6Vvi8Hq8URiuH5kavdiWPc',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC5HYcUCnIDkMFBsOXChx9J2nuvyU2BVRbiK54GGkBpA1NK9QJ4DxVL4F9TQQ_TKvd3-kPB64d95-CxZURdO0BZAoLhXQ1pNovP5dLZBb8kzyb292uEEhdPYc99ad3JYrZMcEwNY_tB93mvvGHsdD_Kly1Kue9zUk-SDkAE-Kv1jtmikNsjEtFxPcQbi3NDxI9t7xvVVXMUHlmReS1ytz1NrlXAUWnpbM1bbptxBDevxmG13LtorKm9HEtYrqL0IJhPKNcy1nKm5iY',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDbXr51sf-aoz4So9zDPOLTIhx3fptXWkhOdhLQMOBWc-cuPhWRzTBTvxSgI62iKi5ctLbdwTYyXrjptb43oD_AHy4B6_Yw7fdaKhWTpDkIpUPpL0olRdqQil5eaPeFEJB3-lyRSmK-0_fyULfwijD5psdUpsU7y9XmMr29ZBkX8DXqmnTBHsfYReUmeoXteYH9KwV07Lg3ycYlGHs-OcFN6WysOR6qslaaydaTQW8jqhh-FGrQj2p-zipSkLTZk2WbASQ-uu2Wih0',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCJC-JIwJ-bT_IgDAjA6MXiAwX9d94Qz26pr-zZ3Mv7TnP2lRcEDBl_CDrPv1SobZWojUVOvnQ5q9FiuVn0cp8Rp-nHPRX5bTcx2z9eFG2iniZOqdArk9fCTA87HPQdCqFuKxt8vrXXKnZXV8sGLgfI0Ws0WKxWaGG0kaKrapcLHTOp-mRY1jpUeAx_IBaz2paPpdpYsRMOrHXY9KcciiWs0U7FPuANX_9CQbU6JlsJk4shwz4ANusvijE02GQapHEnJRk0z4uhWmo',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAVJmVmpoyffFTkfBy-2Y0ixhYM6G30V0a2iXqjY1oEE3XMZqgnWJW_UaEj2iCqRBnRW2PeXjUrtRySJKr-hyLv8GeAyQxcRAySwmfyaBVoiGoMuumhFJxk5tRuNIAe1JXLMo7FToouti3nCqBUCSuPb_1KyCCk-8_xoSjJIZ952MJ4GQpn3cNXobAwTN22rFVspZwJ90dAYsqAofxRAunZx4pn6SVUPN8dwo9hi4NdG5kkIVVeJPIXyRpa227sjZxsvzR61nhPp2Y',
];

const MyHero = ({ section }: SectionComponentProps) => {
  const s = section.settings;
  const headline = s.headline || 'THE NEW EMPIRE';
  const subtitle = s.subtitle || s.subheadline || 'Curated Excellence & Timeless Precision';
  const ctaText = s.cta_text || 'Discover Collection';
  const ctaLink = s.cta_link || '/products';
  const bgImage = s.hero_image_url || HERO_BG;

  return (
    <div className="w-full saw-saw-hero-root">
      {/* ── Section 1: Full-screen Hero ──────────────────────────── */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{ height: '100vh', minHeight: '700px' }}
      >
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${bgImage}')`,
            backgroundAttachment: 'fixed',
          }}
        >
          <div
            className="absolute inset-0"
            style={{ backgroundColor: 'hsl(var(--foreground) / 0.2)' }}
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1
            className="font-extrabold text-7xl md:text-9xl uppercase mb-6"
            style={{
              fontFamily: '"Montserrat", "Cairo", sans-serif',
              color: '#b1a670',
              letterSpacing: '-0.02em',
              textShadow: '0 8px 30px rgba(0,0,0,0.4)',
            }}
          >
            {headline}
          </h1>
          <p
            className="font-light text-lg md:text-xl uppercase"
            style={{
              color: 'hsl(var(--background))',
              letterSpacing: '0.5em',
              fontFamily: '"Manrope", "Cairo", sans-serif',
            }}
          >
            {subtitle}
          </p>
          <div className="mt-12">
            <a
              href={ctaLink}
              className="inline-block px-12 py-4 text-sm font-bold uppercase transition-all duration-500 no-underline hover:scale-105"
              style={{
                backgroundColor: 'hsl(var(--primary))',
                color: '#ffffff',
                letterSpacing: '0.15em',
                fontFamily: '"Manrope", "Cairo", sans-serif',
              }}
            >
              {ctaText}
            </a>
          </div>
        </div>
      </section>

      {/* ── Section 2: New Classic Pullover split ────────────────── */}
      <section
        className="py-32 overflow-hidden"
        style={{ backgroundColor: 'hsl(40 20% 95%)' /* surface-container-low */ }}
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-16">
            <div className="w-full md:w-1/2">
              <img
                src={PULLOVER_IMG}
                alt="New Classic Pullover"
                className="w-full object-cover"
                style={{ aspectRatio: '4/5' }}
                loading="lazy"
              />
            </div>
            <div className="w-full md:w-1/2" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <span
                className="text-sm uppercase font-bold"
                style={{
                  fontFamily: '"Montserrat", "Cairo", sans-serif',
                  letterSpacing: '0.2em',
                  color: 'hsl(var(--primary))',
                }}
              >
                Limited Edition
              </span>
              <h2
                className="saw-text-fill-reveal text-5xl md:text-7xl font-bold leading-tight cursor-default"
                style={{
                  fontFamily: '"Montserrat", "Cairo", sans-serif',
                }}
              >
                New Classic Pullover
              </h2>
              <p
                className="text-lg leading-relaxed max-w-md"
                style={{
                  color: 'hsl(var(--muted-foreground))',
                  fontFamily: '"Manrope", "Cairo", sans-serif',
                }}
              >
                Crafted from the finest reclaimed cashmere, the New Classic Pullover represents the bridge between heritage silhouettes and future aesthetics. A gold-threaded hem marks the signature of the Saw Saw artisan.
              </p>
              <a
                href="/products"
                className="inline-block font-bold uppercase text-sm no-underline transition-all"
                style={{
                  color: 'hsl(var(--primary))',
                  borderBottom: '2px solid hsl(var(--primary))',
                  paddingBottom: '8px',
                  letterSpacing: '0.15em',
                  width: 'fit-content',
                }}
              >
                View Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 3: Curated Verticals ──────────────────────────── */}
      <section className="py-32" style={{ backgroundColor: 'hsl(var(--background))' }}>
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col mb-20">
            <h3
              className="text-4xl italic mb-4"
              style={{
                fontFamily: '"Noto Serif", "Cairo", serif',
                color: 'hsl(var(--foreground))',
              }}
            >
              Curated Verticals
            </h3>
            <div
              style={{
                height: '1px',
                width: '96px',
                backgroundColor: 'hsl(var(--accent))',
              }}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: CAT_ATELIER, label: 'Atelier' },
              { img: CAT_EMPIRE, label: 'Empire' },
              { img: CAT_GILDED, label: 'Gilded' },
            ].map((cat) => (
              <div
                key={cat.label}
                className="group relative overflow-hidden cursor-pointer transition-transform duration-500 hover:scale-[1.04]"
                style={{
                  aspectRatio: '1/1',
                  border: '2px solid hsl(var(--accent))',
                  padding: '8px',
                }}
              >
                <img
                  src={cat.img}
                  alt={cat.label}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                  style={{ backgroundColor: 'hsl(var(--primary) / 0.2)' }}
                >
                  <span
                    className="font-bold text-2xl uppercase"
                    style={{
                      fontFamily: '"Montserrat", "Cairo", sans-serif',
                      color: '#ffffff',
                      letterSpacing: '0.15em',
                    }}
                  >
                    {cat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 4: Social Echoes ──────────────────────────────── */}
      <section
        className="py-32"
        style={{ backgroundColor: 'hsl(var(--muted))' }}
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h4
              className="font-bold text-sm uppercase mb-2"
              style={{
                fontFamily: '"Montserrat", "Cairo", sans-serif',
                letterSpacing: '0.4em',
                color: 'hsl(var(--primary))',
              }}
            >
              Social Echoes
            </h4>
            <p
              className="text-3xl italic"
              style={{
                fontFamily: '"Noto Serif", "Cairo", serif',
                color: 'hsl(var(--foreground))',
              }}
            >
              @SawSaw_Atelier
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {SOCIAL_IMGS.map((img, idx) => (
              <div
                key={img}
                className="overflow-hidden"
                style={{
                  aspectRatio: '1/1',
                  backgroundColor: 'hsl(40 10% 89%)',
                }}
              >
                <img
                  src={img}
                  alt={`Social ${idx + 1}`}
                  className="w-full h-full object-cover transition-opacity hover:opacity-100"
                  style={{ opacity: 0.9 }}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default MyHero;
