// Y2K primitive shapes & decorations
const Sparkle = ({ size = 24, color = 'oklch(0.95 0.05 80)', x = 0, y = 0, rot = 0, style = {} }) => (
  <div className="sparkle" style={{
    width: size, height: size, left: x, top: y,
    transform: `rotate(${rot}deg)`,
    color,
    filter: `drop-shadow(0 0 ${size/3}px ${color})`,
    ...style
  }}>
    <div className="sparkle-4" />
  </div>
);

const Star = ({ size = 24, color = 'oklch(0.83 0.15 85)', x = 0, y = 0, rot = 0, style = {} }) => (
  <div className="sparkle" style={{
    width: size, height: size, left: x, top: y,
    transform: `rotate(${rot}deg)`,
    color, ...style
  }}>
    <div className="star" />
  </div>
);

// Glossy chrome ring with optional inner content
const ChromeBubble = ({ size = 200, children, style = {} }) => (
  <div style={{
    width: size, height: size, borderRadius: '50%',
    background: 'var(--chrome)',
    boxShadow: 'inset 0 -8px 24px oklch(0.35 0.18 18 / 0.5), inset 0 8px 16px oklch(1 0 0 / 0.6), 0 12px 40px -8px oklch(0.55 0.22 18 / 0.4)',
    position: 'relative',
    display: 'grid', placeItems: 'center',
    ...style
  }}>
    {children}
  </div>
);

// Dotted Y2K star burst (radiating lines)
const StarBurst = ({ size = 60, color = 'var(--coral-deep)', count = 12, style = {} }) => (
  <div style={{
    width: size, height: size, position: 'relative', ...style
  }}>
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} style={{
        position: 'absolute',
        left: '50%', top: '50%',
        width: 2, height: size * 0.42,
        background: color,
        transformOrigin: 'top center',
        transform: `translate(-50%, 0) rotate(${(360 / count) * i}deg) translateY(${size * 0.12}px)`,
        borderRadius: 2
      }} />
    ))}
  </div>
);

// Pill / lozenge button
const Pill = ({ children, bg = 'var(--ink)', color = 'var(--cream)', size = 'md', style = {}, onClick }) => {
  const sizes = {
    sm: { padding: '6px 14px', fontSize: 12 },
    md: { padding: '10px 22px', fontSize: 14 },
    lg: { padding: '14px 28px', fontSize: 16 }
  };
  return (
    <button onClick={onClick} style={{
      borderRadius: 999, border: 'none', background: bg, color,
      fontFamily: 'Tajawal, sans-serif', fontWeight: 700,
      cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8,
      ...sizes[size], ...style
    }}>
      {children}
    </button>
  );
};

// Holographic chrome chip
const ChromeChip = ({ children, style = {} }) => (
  <div style={{
    display: 'inline-flex', alignItems: 'center', gap: 6,
    padding: '6px 14px', borderRadius: 999,
    background: 'var(--chrome)',
    color: 'var(--ink)',
    fontFamily: 'Tajawal, sans-serif', fontWeight: 700,
    fontSize: 12,
    border: '1.5px solid oklch(0.18 0.04 30)',
    boxShadow: 'inset 0 -2px 4px oklch(0.4 0.15 18 / 0.3), inset 0 2px 3px oklch(1 0 0 / 0.6)',
    ...style
  }}>
    {children}
  </div>
);

// SVG placeholder for imagery (subtle stripes + label)
const Placeholder = ({ w = 200, h = 200, label = 'image', style = {} }) => (
  <div style={{
    width: w, height: h,
    background: 'repeating-linear-gradient(45deg, oklch(0.92 0.04 60), oklch(0.92 0.04 60) 8px, oklch(0.88 0.05 60) 8px, oklch(0.88 0.05 60) 16px)',
    border: '1.5px dashed oklch(0.32 0.04 30)',
    color: 'oklch(0.32 0.04 30)',
    fontFamily: 'JetBrains Mono, monospace', fontSize: 11,
    display: 'grid', placeItems: 'center', textAlign: 'center', padding: 8,
    ...style
  }}>
    {label}
  </div>
);

Object.assign(window, { Sparkle, Star, ChromeBubble, StarBurst, Pill, ChromeChip, Placeholder });
