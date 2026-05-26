export const Logo = ({ height = 32, dark = false, className = '', style = {} }) => (
  <img
    src={dark ? '/DIAMLogoHorizontal-sharp-reverse.png' : '/DIAMLogoHorizontal-sharp.png'}
    alt="DIAM General Services"
    className={className}
    style={{ height, display: 'block', ...style }}
  />
);

export const LogoMark = ({ size = 32, dark = false, style = {} }) => (
  <img
    src={dark ? '/LogoMark-white.png' : '/LogoMark.png'}
    alt="DIAM mark"
    style={{ width: size, height: size, display: 'block', ...style }}
  />
);
