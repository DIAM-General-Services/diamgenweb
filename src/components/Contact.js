import { Button, DownloadIcon, ArrowRight } from './Atoms';

export const Contact = () => (
  <section className="diam-section diam-section--inverted" id="contact">
    <div className="diam-contact">
      <div className="diam-contact__lead">
        <div className="eyebrow diam-contact__eyebrow">§ 03 · Contact</div>
        <h2 className="diam-contact__h">
          For sources sought, RFI responses,<br/>
          and small-services solicitations.
        </h2>
        <p className="diam-contact__p">
          The fastest path is the Capability Statement, then a direct email
          to the principal. We respond inside one business day. If your
          solicitation is set-aside-eligible and inside our NAICS map, we
          will tell you straight away whether we can bid responsibly.
        </p>
        <div className="diam-contact__actions">
          <Button href="/diam-capability-statement.pdf" download variant="outline">
            <DownloadIcon />
            Capability Statement, PDF
          </Button>
          <a href="mailto:roland@diamgen.com?subject=Solicitation%20-%20DIAM%20General%20Services"
             className="diam-contact__mail">
            roland@diamgen.com <ArrowRight />
          </a>
        </div>
      </div>

      <div className="diam-contact__card">
        <div className="diam-contact__card-head">
          <span className="label">Office of record</span>
          <span className="mono diam-contact__sealref">No. 9TNZ1</span>
        </div>
        <div className="diam-contact__addr">
          <div className="diam-contact__addr-name">DIAM General Services, LLC</div>
          <div>615 N Upper Broadway St, Ste 639</div>
          <div>Corpus Christi, Texas 78401-0727</div>
        </div>

        <div className="diam-contact__row">
          <div className="diam-contact__row-k label">Phone</div>
          <div className="diam-contact__row-v mono">361-419-7579</div>
        </div>
        <div className="diam-contact__row">
          <div className="diam-contact__row-k label">Email</div>
          <div className="diam-contact__row-v">roland@diamgen.com</div>
        </div>
        <div className="diam-contact__row">
          <div className="diam-contact__row-k label">Web</div>
          <div className="diam-contact__row-v">diamgen.com</div>
        </div>
        <div className="diam-contact__row">
          <div className="diam-contact__row-k label">Principal</div>
          <div className="diam-contact__row-v">Roland Rodriguez · founder</div>
        </div>

        <div className="diam-contact__id-strip">
          <div><span className="label">UEI</span><span className="mono">J8M3S5QBBCA1</span></div>
          <div><span className="label">CAGE</span><span className="mono">9TNZ1</span></div>
          <div><span className="label">State</span><span className="mono">Texas</span></div>
        </div>
      </div>
    </div>
  </section>
);
