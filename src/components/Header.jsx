import { Logo } from './Logo';
import { Button, DownloadIcon } from './Atoms';

export const Header = () => (
  <header className="diam-header">
    <div className="diam-header__inner">
      <a href="#top" className="diam-header__brand" aria-label="DIAM General Services — home">
        <Logo height={28} />
      </a>
      <nav className="diam-header__nav" aria-label="Primary">
        <a href="#capabilities">Capabilities</a>
        <a href="#vehicles">Vehicles &amp; codes</a>
        <a href="#contact">Contact</a>
      </nav>
      <Button href="/diam-capability-statement.pdf" download>
        <DownloadIcon />
        Capability Statement
      </Button>
    </div>
  </header>
);
