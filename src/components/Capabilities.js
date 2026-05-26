import { Icon } from './Icons';

const items = [
  {
    n: '01',
    icon: 'scroll',
    h: 'Prime contract administration',
    p: 'DIAM holds the contract and is the single point of accountability for the CO and COR. We run award acceptance, modifications, period-of-performance tracking, and deliverable / CDRL tracking, so the government has one phone number to call.',
  },
  {
    n: '02',
    icon: 'handshake',
    h: 'Subcontractor sourcing and management',
    p: 'We vet local performers in the geography of the work, flow down the required clauses, and manage their performance against the PWS. The crews are theirs. The performance is ours.',
  },
  {
    n: '03',
    icon: 'chart-line-up',
    h: 'Quality assurance and performance monitoring',
    p: 'Documented QA/QC against the statement of work. Regular performance reporting back to the COR. When something slips, we catch it before the customer does, and we keep the record that proves it.',
  },
  {
    n: '04',
    icon: 'shield-check',
    h: 'Federal compliance and invoicing',
    p: 'Live SAM registration, wage-determination diligence, IPP invoicing already in production on our current contract, and the records discipline that makes closeout a paperwork exercise instead of a fire drill.',
  },
];

export const Capabilities = () => (
  <section className="diam-section" id="capabilities">
    <div className="diam-section__head">
      <span className="num">§ 01</span>
      <span className="label">Capabilities</span>
      <h2 className="diam-section__title">
        The work we perform is contract administration.<br/>
        <span className="diam-section__title-muted">The labor is performed by vetted subcontractors under our management.</span>
      </h2>
    </div>

    <div className="diam-caps">
      {items.map(it => (
        <article key={it.n} className="diam-cap">
          <div className="diam-cap__top">
            <span className="diam-cap__num mono">{it.n}</span>
            <Icon name={it.icon} size={28} />
          </div>
          <h3 className="diam-cap__h">{it.h}</h3>
          <p className="diam-cap__p">{it.p}</p>
        </article>
      ))}
    </div>
  </section>
);
