import { Button, DownloadIcon, ArrowRight, KV, Pip } from './Atoms';

export const Hero = () => (
  <section className="diam-hero" id="top">
    <div className="diam-hero__grid">
      <div className="diam-hero__copy">
        <div className="eyebrow diam-hero__eyebrow">
          <span>DIAM General Services, LLC</span>
          <span className="diam-hero__sep" aria-hidden="true"></span>
          <span>VOSB · Texas · est. 2024</span>
        </div>

        <h1 className="diam-hero__h1">
          We hold the contract.<br/>
          <span className="diam-hero__h1-accent">You hold us accountable.</span>
        </h1>

        <p className="diam-hero__lede">
          DIAM is a federal prime for small services buys — facilities,
          grounds, and administrative support — managing vetted local
          performers under one point of accountability. We run the program;
          our subcontractors run the work.
        </p>

        <div className="diam-hero__actions">
          <Button href="/diam-capability-statement.pdf" download>
            <DownloadIcon />
            Capability Statement, PDF
          </Button>
          <Button href="#contact" variant="ghost">
            Contact <ArrowRight />
          </Button>
        </div>
      </div>

      <aside className="diam-hero__dossier" aria-label="Entity summary">
        <div className="diam-hero__dossier-head">
          <span className="label">Entity dossier</span>
          <span className="mono diam-hero__dossier-rev">v.26·05</span>
        </div>
        <div className="diam-hero__dossier-body">
          <KV k="Legal entity" v="DIAM General Services, LLC" />
          <KV k="UEI"          v="J8M3S5QBBCA1" mono />
          <KV k="CAGE"         v="9TNZ1" mono />
          <KV k="Set-aside"    v={<><Pip tone="active"/>VOSB · Small Business</>} />
          <KV k="SAM status"   v={<><Pip tone="active"/>Active · All Awards</>} />
          <KV k="State"        v="Texas" />
          <KV k="Principal"    v="Roland Rodriguez, founder" />
        </div>
        <div className="diam-hero__dossier-foot mono">
          See full registrations · §<a href="#vehicles">Vehicles &amp; codes</a>
        </div>
      </aside>
    </div>

    <div className="diam-hero__ticker" aria-hidden="true">
      <span className="label">Now executing</span>
      <span className="diam-hero__ticker-divider"></span>
      <span className="mono">191BWC26P0037</span>
      <span className="diam-hero__ticker-divider"></span>
      <span>IBWC · Foreign Affairs Office</span>
      <span className="diam-hero__ticker-divider"></span>
      <span>FFP · base + 4 option years</span>
      <span className="diam-hero__ticker-divider"></span>
      <span><Pip tone="active"/>Active</span>
    </div>
  </section>
);
