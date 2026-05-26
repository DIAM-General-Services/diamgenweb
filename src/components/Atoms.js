export const RuleLabel = ({ num, name, children }) => (
  <div className="rule-label">
    {num ? <span className="num">{num}</span> : null}
    <span className="name">{name}</span>
    {children}
  </div>
);

export const Eyebrow = ({ children, style = {} }) => (
  <div className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, ...style }}>
    {children}
  </div>
);

export const Pip = ({ tone = 'active' }) => <span className={`pip ${tone}`}></span>;

export const Pill = ({ children, tone }) => {
  const tones = {
    active:  { c: '#2E6B4E', bg: '#E5EEE9', b: '#C5D9CE' },
    pending: { c: '#8B6914', bg: '#F5ECD5', b: '#E5D7B0' },
    navy:    { c: '#112A44', bg: '#E4E9F0', b: '#C7CFDA' },
    ops:     { c: '#7C2818', bg: '#F4E1DC', b: '#E0BBB0' },
    plain:   { c: '#0E1620', bg: 'transparent', b: 'rgba(14,22,32,0.18)' },
  };
  const t = tones[tone] || tones.plain;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      fontFamily: 'var(--sans)', fontSize: 11, fontWeight: 600,
      letterSpacing: '0.06em', textTransform: 'uppercase',
      color: t.c, background: t.bg, border: `1px solid ${t.b}`,
      padding: '4px 10px', borderRadius: 2,
    }}>{children}</span>
  );
};

export const Button = ({ href, onClick, children, variant = 'solid', ...rest }) => {
  const cls = variant === 'outline' ? 'btn btn-outline' : variant === 'ghost' ? 'btn btn-ghost' : 'btn';
  if (href) {
    return <a href={href} onClick={onClick} className={cls} {...rest}>{children}</a>;
  }
  return <button type="button" onClick={onClick} className={cls} {...rest}>{children}</button>;
};

export const ArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" strokeLinejoin="miter">
    <path d="M5 12h14M13 6l6 6-6 6"/>
  </svg>
);

export const DownloadIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" strokeLinejoin="miter">
    <path d="M12 4v12M6 11l6 6 6-6M5 21h14"/>
  </svg>
);

export const KV = ({ k, v, mono }) => (
  <div className="kv">
    <div className="k">{k}</div>
    <div className={'v' + (mono ? ' mono' : '')}>{v}</div>
  </div>
);
