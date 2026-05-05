// Typography system + applications

const TypeRow = ({ label, en, family, weight, size, sample, rtl, letter = '0', accent, italics }) => (
  <div style={{ borderBottom: '1.5px dashed oklch(0.85 0.02 30)', padding: '20px 0', display: 'grid', gridTemplateColumns: '180px 1fr', gap: 24, alignItems: 'center' }}>
    <div>
      <div style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: 11, letterSpacing: '0.22em', fontWeight: 700, color: 'oklch(0.62 0.21 28)' }}>
        {label}
      </div>
      <div style={{ fontFamily: 'Tajawal, sans-serif', fontSize: 13, fontWeight: 700, marginTop: 4 }}>{en}</div>
      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 10, color: 'oklch(0.32 0.04 30)', marginTop: 2 }}>
        {family} · {weight}
      </div>
    </div>
    <div style={{
      fontFamily: family, fontWeight: weight, fontSize: size, letterSpacing: letter,
      color: accent ? 'oklch(0.62 0.21 28)' : 'oklch(0.18 0.04 30)',
      direction: rtl ? 'rtl' : 'ltr', lineHeight: 1.05,
      fontStyle: italics ? 'italic' : 'normal'
    }}>
      {sample}
    </div>
  </div>
);

const ScaleBlock = ({ children, label }) => (
  <div style={{
    background: 'oklch(0.97 0.02 80)', border: '1.5px solid oklch(0.85 0.02 30)',
    borderRadius: 14, padding: '28px 32px'
  }}>
    {label && <div style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: 11, letterSpacing: '0.3em', fontWeight: 700, color: 'oklch(0.62 0.21 28)', marginBottom: 18 }}>{label}</div>}
    {children}
  </div>
);

// ====== APPLICATIONS ======

// 1. Sticker / promo
const StickerApp = () => (
  <div style={{
    position: 'relative', width: 320, height: 320, borderRadius: '50%',
    background: 'oklch(0.83 0.15 85)', border: '3px solid oklch(0.18 0.04 30)',
    boxShadow: '6px 6px 0 oklch(0.18 0.04 30)',
    display: 'grid', placeItems: 'center', overflow: 'hidden'
  }}>
    {/* circular text */}
    <svg viewBox="0 0 320 320" width="320" height="320" style={{ position: 'absolute', inset: 0 }}>
      <defs>
        <path id="circ" d="M 160 160 m -130 0 a 130 130 0 1 1 260 0 a 130 130 0 1 1 -260 0" />
      </defs>
      <text fontFamily='"Space Grotesk", sans-serif' fontWeight="700" fontSize="16" letterSpacing="6" fill="oklch(0.18 0.04 30)">
        <textPath href="#circ" startOffset="0">
          ROAM ANYWHERE · TAJAWWAL · ESIM · 200+ COUNTRIES · 5G READY ·
        </textPath>
      </text>
    </svg>
    <div style={{ textAlign: 'center', direction: 'rtl' }}>
      <div style={{ fontFamily: '"Rubik", sans-serif', fontWeight: 900, fontSize: 64, lineHeight: 0.9, color: 'oklch(0.18 0.04 30)' }}>
        تجول
      </div>
      <div style={{ fontFamily: 'Tajawal, sans-serif', fontWeight: 900, fontSize: 18, color: 'oklch(0.62 0.21 28)', marginTop: 6 }}>
        ✦ سافر · اتصل · انبسط ✦
      </div>
    </div>
  </div>
);

// 2. Social card
const SocialCard = () => (
  <div style={{
    width: 360, height: 240, borderRadius: 22, position: 'relative', overflow: 'hidden',
    background: 'linear-gradient(135deg, oklch(0.92 0.07 65), oklch(0.72 0.18 35) 60%, oklch(0.55 0.24 350))',
    border: '2.5px solid oklch(0.18 0.04 30)', boxShadow: '5px 5px 0 oklch(0.18 0.04 30)',
    padding: 20, color: 'oklch(0.97 0.02 80)', direction: 'rtl'
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <BubbleMark size={48} ink="oklch(0.18 0.04 30)" fill="oklch(0.97 0.02 80)" />
      <span style={{
        background: 'oklch(0.18 0.04 30)', color: 'oklch(0.97 0.02 80)',
        padding: '4px 10px', borderRadius: 99,
        fontFamily: 'Space Grotesk', fontSize: 10, letterSpacing: '0.18em', fontWeight: 700
      }}>NEW · جديد</span>
    </div>
    <div style={{
      fontFamily: '"Rubik", sans-serif', fontWeight: 900, fontSize: 34, lineHeight: 1, marginTop: 16,
      textShadow: '3px 3px 0 oklch(0.18 0.04 30)'
    }}>
      رحلتك تبدأ <br /> بفقاعة بيانات!
    </div>
    <div style={{
      position: 'absolute', bottom: 18, right: 20, left: 20,
      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
      fontFamily: 'Tajawal, sans-serif', fontWeight: 700, fontSize: 13
    }}>
      <span>تجول · @tajawwal.sa</span>
      <span style={{
        background: 'oklch(0.18 0.04 30)', padding: '8px 14px', borderRadius: 99,
        fontSize: 12
      }}>حمّل التطبيق ←</span>
    </div>
  </div>
);

// 3. Headline application
const HeadlineApp = () => (
  <div style={{
    background: 'oklch(0.97 0.02 80)', border: '1.5px solid oklch(0.85 0.02 30)',
    borderRadius: 14, padding: '40px 36px', direction: 'rtl'
  }}>
    <div style={{ fontFamily: '"Space Grotesk", sans-serif', fontSize: 11, letterSpacing: '0.25em', fontWeight: 700, color: 'oklch(0.62 0.21 28)' }}>
      HEADLINE · إعلان
    </div>
    <div style={{ fontFamily: '"Rubik", sans-serif', fontWeight: 900, fontSize: 64, lineHeight: 1, color: 'oklch(0.18 0.04 30)', marginTop: 14, letterSpacing: '-0.04em' }}>
      نتك مَعَك<span style={{ color: 'oklch(0.62 0.21 28)' }}>،</span> فين ما رحت
    </div>
    <div style={{ fontFamily: 'Tajawal, sans-serif', fontWeight: 500, fontSize: 18, color: 'oklch(0.32 0.04 30)', marginTop: 14, lineHeight: 1.6, maxWidth: 560 }}>
      eSIM يشتغل في ٢٠٠+ دولة. بدون شريحة، بدون متاعب — فعّلها بـ QR وانطلق. السرعة 5G، السعر يبدأ من ٢٥ ر.س.
    </div>
  </div>
);

Object.assign(window, { TypeRow, ScaleBlock, StickerApp, SocialCard, HeadlineApp });
