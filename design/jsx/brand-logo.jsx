// Tajawwal — Bubbly logo & type system v2
// Pivoting back to bubbly/fun brief: rounded forms, soft chunky letters,
// a friendly mark, expressive wordmark, full type scale & applications.

// ============ MARK: speech bubble + travel pin ============
// A rounded bubble (the "data" / chat metaphor) with an integrated location pin tail
// → reads as "talk anywhere" + "travel" simultaneously
const BubbleMark = ({ size = 200, ink = 'oklch(0.18 0.04 30)', fill = 'oklch(0.72 0.18 35)', accent = 'oklch(0.83 0.15 85)', pop = 'oklch(0.97 0.02 80)' }) => (
  <svg viewBox="0 0 100 110" width={size} style={{ display: 'block' }}>
    {/* shadow */}
    <ellipse cx="52" cy="103" rx="26" ry="3" fill={ink} opacity="0.15" />
    {/* bubble body */}
    <path d="M 50 6 C 75 6 90 22 90 42 C 90 62 75 76 55 76 L 52 76 L 38 96 L 36 76 C 22 72 10 60 10 42 C 10 22 25 6 50 6 Z"
          fill={fill} stroke={ink} strokeWidth="3.5" strokeLinejoin="round" />
    {/* gloss highlight */}
    <ellipse cx="34" cy="22" rx="14" ry="6" fill={pop} opacity="0.55" />
    {/* travel pin inside */}
    <circle cx="50" cy="38" r="14" fill={pop} stroke={ink} strokeWidth="3" />
    <circle cx="50" cy="38" r="5" fill={accent} stroke={ink} strokeWidth="2.5" />
    {/* sparkle */}
    <path d="M 76 18 L 78 24 L 84 26 L 78 28 L 76 34 L 74 28 L 68 26 L 74 24 Z" fill={accent} stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

// ============ ARABIC WORDMARK — bubbly, custom-tuned with Rubik 900 ============
// We'll use Rubik (rounded geometric) or Cairo Black with kerning + a coral underline
const Wordmark = ({ size = 360, ink = 'oklch(0.18 0.04 30)', accent = 'oklch(0.62 0.21 28)', font = '"Rubik", "Tajawal", sans-serif' }) => (
  <div style={{ position: 'relative', display: 'inline-block', direction: 'rtl' }}>
    <span style={{
      fontFamily: font, fontWeight: 900, fontSize: size,
      lineHeight: 0.95, letterSpacing: '-0.05em', color: ink
    }}>
      تجول
    </span>
    {/* underline swoosh */}
    <svg viewBox="0 0 200 14" width={size * 0.85}
         style={{ position: 'absolute', right: '8%', bottom: -size*0.04, display: 'block' }}>
      <path d="M 4 8 Q 60 0 110 6 T 196 8" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" />
    </svg>
  </div>
);

// ============ PRIMARY LOCKUP ============
const PrimaryLogo = ({ size = 520, dark = false }) => {
  const ink = dark ? 'oklch(0.97 0.02 80)' : 'oklch(0.18 0.04 30)';
  const accent = 'oklch(0.62 0.21 28)';
  return (
    <div style={{ width: size, color: ink, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: size * 0.025 }}>
      <BubbleMark size={size * 0.34} ink={ink} fill={dark ? 'oklch(0.62 0.21 28)' : 'oklch(0.72 0.18 35)'} />
      <Wordmark size={size * 0.36} ink={ink} accent={accent} />
      <div style={{
        fontFamily: '"Space Grotesk", sans-serif', fontSize: size * 0.038,
        letterSpacing: '0.36em', textTransform: 'uppercase', fontWeight: 600, opacity: 0.85,
        display: 'flex', alignItems: 'center', gap: size * 0.02
      }}>
        <span style={{ width: size * 0.04, height: 1.5, background: ink }} />
        TAJAWWAL · ESIM
        <span style={{ width: size * 0.04, height: 1.5, background: ink }} />
      </div>
    </div>
  );
};

// ============ HORIZONTAL LOCKUP ============
const HLockup = ({ size = 480, dark = false }) => {
  const ink = dark ? 'oklch(0.97 0.02 80)' : 'oklch(0.18 0.04 30)';
  const accent = 'oklch(0.62 0.21 28)';
  return (
    <div style={{ width: size, color: ink, display: 'flex', alignItems: 'center', gap: size * 0.04, direction: 'rtl' }}>
      <BubbleMark size={size * 0.22} ink={ink} fill={dark ? 'oklch(0.62 0.21 28)' : 'oklch(0.72 0.18 35)'} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: size * 0.012 }}>
        <Wordmark size={size * 0.24} ink={ink} accent={accent} />
        <span style={{
          fontFamily: '"Space Grotesk", sans-serif', fontSize: size * 0.028,
          letterSpacing: '0.3em', textTransform: 'uppercase', fontWeight: 600, opacity: 0.8
        }}>
          TAJAWWAL · ESIM
        </span>
      </div>
    </div>
  );
};

Object.assign(window, { BubbleMark, Wordmark, PrimaryLogo, HLockup });
