const svgProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 256 256',
  fill: 'currentColor',
  'aria-hidden': true,
  focusable: 'false',
};

export const Icon = ({ name, size = 24, color, style = {} }) => {
  const wrap = (paths) => (
    <svg {...svgProps} width={size} height={size}
         style={{ display: 'inline-block', verticalAlign: '-0.125em', color, ...style }}>
      {paths}
    </svg>
  );
  switch (name) {
    case 'scroll':
      return wrap(<>
        <path d="M48,40V184a32,32,0,0,1-32,32H184a32,32,0,0,1-32-32V40Z" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M208,216a32,32,0,0,1-32-32V152h64v32A32,32,0,0,1,208,216Z" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="88" y1="80" x2="160" y2="80" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="88" y1="112" x2="120" y2="112" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
      </>);
    case 'handshake':
      return wrap(<>
        <path d="M104,148l-29-29a16,16,0,0,0-22.6,0L24,148" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M152,108l29-29a16,16,0,0,1,22.6,0L232,108" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M199.6,75.3c-26.7-5.9-50.7,1.3-65.1,11.7a16,16,0,0,1-18.1.2L88,68C72,57,40,57,24,76" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M52.4,148.4l52,52a16,16,0,0,0,22.6,0l8-8,32,32a16,16,0,0,0,22.6-22.6" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M167.6,209.4l-25.4-25.4,32-32,40,40a16,16,0,0,1-22.6,22.6Z" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
      </>);
    case 'chart-line-up':
      return wrap(<>
        <polyline points="224 88 144 168 104 128 32 200" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="224 144 224 88 168 88" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
      </>);
    case 'shield-check':
      return wrap(<>
        <path d="M40,114.79V56a8,8,0,0,1,8-8H208a8,8,0,0,1,8,8v58.79c0,84.21-71.41,112.06-85.78,116.8a7.36,7.36,0,0,1-4.44,0C111.41,226.85,40,199,40,114.79Z" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="88 136 112 160 168 104" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
      </>);
    case 'check-circle':
      return wrap(<>
        <circle cx="128" cy="128" r="96" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="172 104 113.3 160 84 132" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
      </>);
    case 'flag':
      return wrap(<>
        <line x1="40" y1="216" x2="40" y2="48" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M40,168c64-32,112,32,176,0V48C152,80,104,16,40,48" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
      </>);
    case 'download':
      return wrap(<>
        <line x1="128" y1="144" x2="128" y2="32" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="216 144 216 208 40 208 40 144" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="168 104 128 144 88 104" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
      </>);
    case 'arrow-right':
      return wrap(<>
        <line x1="40" y1="128" x2="216" y2="128" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="144 56 216 128 144 200" fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"/>
      </>);
    default:
      return null;
  }
};
