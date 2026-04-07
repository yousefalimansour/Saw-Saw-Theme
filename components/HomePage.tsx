/**
 * Saw Saw HomePage — The Gilded Curator
 *
 * Implements the editorial luxury patterns from the design spec:
 *  1. Full-screen parallax hero with massive Montserrat headline + tracked subline
 *  2. "New Classic Pullover" → 12-column asymmetric 5/7 split, text-fill-reveal headline,
 *     editorial label number (01 / 04)
 *  3. "Curated Verticals" → 3 framed category cards, slow zoom + ghost overlay + slide-up CTA
 *  4. "Social Echoes" → 5-up Instagram-style grid with slow zoom on hover
 *
 * Conventions:
 *  - aspect ratio containers frame every image (no warping)
 *  - razor-sharp 0px corners everywhere
 *  - generous breathing room (py-32, gap-16)
 *  - typography: Noto Serif italic for headlines, Montserrat tracked uppercase for labels
 */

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

const CATEGORIES = [
  { img: CAT_ATELIER, label: 'Atelier', labelAr: 'الأتيليه', number: '01' },
  { img: CAT_EMPIRE, label: 'Empire', labelAr: 'الإمبراطورية', number: '02' },
  { img: CAT_GILDED, label: 'Gilded', labelAr: 'المُذهّب', number: '03' },
];

const HomePage = () => {
  return (
    <div className="w-full" dir="rtl">
      {/* ══ Section 1 — Full-screen Parallax Hero ════════════════════ */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{ height: '100vh', minHeight: '700px' }}
      >
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${HERO_BG}')`,
            backgroundAttachment: 'fixed',
          }}
        >
          <div
            className="absolute inset-0"
            style={{ backgroundColor: 'hsl(var(--foreground) / 0.3)' }}
          />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl">
          <span
            className="block mb-8"
            style={{
              fontFamily: '"Montserrat", "Cairo", sans-serif',
              fontSize: '11px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.4em',
              color: '#b1a670',
            }}
          >
            FW / 26 — Volume I
          </span>

          <h1
            className="font-extrabold text-7xl md:text-9xl uppercase mb-8"
            style={{
              fontFamily: '"Montserrat", "Cairo", sans-serif',
              color: '#b1a670',
              letterSpacing: '-0.02em',
              textShadow: '0 8px 30px rgba(0,0,0,0.4)',
              lineHeight: 0.9,
            }}
          >
            The New Empire
          </h1>

          <p
            className="font-light text-base md:text-lg uppercase"
            style={{
              color: 'hsl(var(--background))',
              letterSpacing: '0.5em',
              fontFamily: '"Manrope", "Cairo", sans-serif',
            }}
          >
            Curated Excellence &amp; Timeless Precision
          </p>

          <div className="mt-14">
            <a
              href="/products"
              className="inline-block px-14 py-5 text-xs font-bold uppercase no-underline transition-all duration-500 hover:scale-105"
              style={{
                backgroundColor: 'hsl(var(--primary))',
                color: '#ffffff',
                letterSpacing: '0.25em',
                fontFamily: '"Montserrat", "Cairo", sans-serif',
              }}
            >
              Discover Collection
            </a>
          </div>
        </div>
      </section>

      {/* ══ Section 2 — New Classic Pullover (12-col 5/7 split) ═════ */}
      <section
        className="py-32 overflow-hidden"
        style={{ backgroundColor: 'hsl(40 20% 95%)' }}
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left column — 5/12 image */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden" style={{ aspectRatio: '4/5' }}>
                <img
                  src={PULLOVER_IMG}
                  alt="New Classic Pullover"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right column — 7/12 editorial copy */}
            <div className="lg:col-span-7 lg:pr-12 flex flex-col gap-8">
              <span className="saw-label-number">01 / 04 — Limited Edition</span>

              <h2
                className="saw-text-fill-reveal text-5xl md:text-7xl leading-[1.05] cursor-default"
                style={{
                  fontFamily: '"Noto Serif", "Cairo", serif',
                  fontStyle: 'italic',
                  fontWeight: 400,
                }}
              >
                New Classic Pullover
              </h2>

              <span className="saw-rule" />

              <p
                className="text-lg leading-relaxed max-w-xl"
                style={{
                  color: 'hsl(var(--muted-foreground))',
                  fontFamily: '"Manrope", "Cairo", sans-serif',
                  fontWeight: 300,
                }}
              >
                Crafted from the finest reclaimed cashmere, the New Classic Pullover represents
                the bridge between heritage silhouettes and future aesthetics. A gold-threaded
                hem marks the signature of the Saw Saw artisan.
              </p>

              <a
                href="/products"
                className="inline-block font-bold uppercase text-xs no-underline transition-all"
                style={{
                  color: 'hsl(var(--primary))',
                  borderBottom: '1px solid hsl(var(--primary))',
                  paddingBottom: '8px',
                  letterSpacing: '0.25em',
                  width: 'fit-content',
                  fontFamily: '"Montserrat", "Cairo", sans-serif',
                }}
              >
                View Details
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ══ Section 3 — Curated Verticals (3 framed cards) ══════════ */}
      <section className="py-32" style={{ backgroundColor: 'hsl(var(--background))' }}>
        <div className="max-w-7xl mx-auto px-8">
          {/* Section header — 12-col asymmetric */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20 items-end">
            <div className="lg:col-span-5">
              <span className="saw-label-number">02 / 04 — Categories</span>
              <h3
                className="text-5xl md:text-6xl mt-4"
                style={{
                  fontFamily: '"Noto Serif", "Cairo", serif',
                  fontStyle: 'italic',
                  color: 'hsl(var(--foreground))',
                  lineHeight: 1.1,
                }}
              >
                Curated Verticals
              </h3>
              <span className="saw-rule" style={{ marginTop: '24px' }} />
            </div>
            <div className="lg:col-span-7 lg:pr-12">
              <p
                className="text-base leading-relaxed max-w-md"
                style={{
                  color: 'hsl(var(--muted-foreground))',
                  fontFamily: '"Manrope", "Cairo", sans-serif',
                  fontWeight: 300,
                }}
              >
                Three vertical languages, one unified philosophy. Each capsule is composed by hand
                and produced in counted runs.
              </p>
            </div>
          </div>

          {/* Three framed category cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CATEGORIES.map((cat) => (
              <a
                key={cat.label}
                href="/products"
                className="group relative block overflow-hidden cursor-pointer no-underline"
                style={{
                  aspectRatio: '4/5',
                  border: '1px solid hsl(var(--accent))',
                  padding: '8px',
                }}
              >
                <div className="relative w-full h-full overflow-hidden">
                  <img
                    src={cat.img}
                    alt={cat.label}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Ghost gold overlay */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ backgroundColor: 'hsl(var(--primary) / 0.25)' }}
                  />

                  {/* Static label number — top */}
                  <div className="absolute top-6 right-6">
                    <span
                      style={{
                        fontFamily: '"Montserrat", "Cairo", sans-serif',
                        fontSize: '10px',
                        fontWeight: 700,
                        letterSpacing: '0.2em',
                        color: '#b1a670',
                      }}
                    >
                      {cat.number}
                    </span>
                  </div>

                  {/* Slide-up label + CTA */}
                  <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col items-center gap-4">
                    <span
                      className="block transition-all duration-500"
                      style={{
                        fontFamily: '"Noto Serif", "Cairo", serif',
                        fontStyle: 'italic',
                        fontSize: '32px',
                        color: '#ffffff',
                        textShadow: '0 2px 12px rgba(0,0,0,0.4)',
                      }}
                    >
                      {cat.labelAr}
                    </span>
                    <span
                      className="inline-block opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out"
                      style={{
                        backgroundColor: '#b1a670',
                        color: '#1c1c18',
                        padding: '12px 28px',
                        fontFamily: '"Montserrat", "Cairo", sans-serif',
                        fontSize: '10px',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.25em',
                      }}
                    >
                      Explore
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ══ Section 4 — Social Echoes ═══════════════════════════════ */}
      <section className="py-32" style={{ backgroundColor: 'hsl(var(--muted))' }}>
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <span className="saw-label-number">04 / 04 — Social Echoes</span>
            <p
              className="text-4xl md:text-5xl mt-4"
              style={{
                fontFamily: '"Noto Serif", "Cairo", serif',
                fontStyle: 'italic',
                color: 'hsl(var(--foreground))',
              }}
            >
              @SawSaw_Atelier
            </p>
            <span className="saw-rule mx-auto" style={{ marginTop: '24px' }} />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {SOCIAL_IMGS.map((img, idx) => (
              <a
                key={img}
                href="#"
                className="group block overflow-hidden no-underline"
                style={{
                  aspectRatio: '1/1',
                  backgroundColor: 'hsl(40 10% 89%)',
                }}
              >
                <img
                  src={img}
                  alt={`Social ${idx + 1}`}
                  className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-105"
                  style={{ opacity: 0.85 }}
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
