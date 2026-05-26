import { Pip } from './Atoms';

const NAICS = [
  { code: '561720', title: 'Janitorial Services',                       psc: 'S201', status: 'target',     fit: 'Strong' },
  { code: '561730', title: 'Landscaping Services',                      psc: 'S208', status: 'target',     fit: 'Strong' },
  { code: '561210', title: 'Facilities Support Services',               psc: 'R699', status: 'target',     fit: 'Strong' },
  { code: '561110', title: 'Office Administrative Services',            psc: 'R799', status: 'target',     fit: 'Strong' },
  { code: '541930', title: 'Translation & Interpretation Services',     psc: 'R608', status: 'registered', fit: 'Active' },
  { code: '541519', title: 'Other Computer Related Services',           psc: 'D399', status: 'registered', fit: 'Govcraft DBA' },
];

const Creds = [
  { k: 'VOSB',                held: true,  note: 'SBA VetCert verified' },
  { k: 'Small Business',      held: true,  note: 'Under size standards for all target NAICS' },
  { k: 'SDB (self-rep.)',     held: true,  note: 'Self-represented in SAM' },
];

export const Vehicles = () => (
  <section className="diam-section diam-section--paper-deep" id="vehicles">
    <div className="diam-section__head">
      <span className="num">§ 02</span>
      <span className="label">Vehicles &amp; codes</span>
      <h2 className="diam-section__title">
        What DIAM is registered to do,<br/>
        <span className="diam-section__title-muted">and what we represent.</span>
      </h2>
    </div>

    <div className="diam-vehicles__grid">
      <div className="diam-vehicles__table-wrap">
        <div className="diam-vehicles__table-head">
          <span className="label">NAICS coverage</span>
          <span className="fine">★ Target codes pending SAM update before set-aside reliance.</span>
        </div>
        <div className="diam-vehicles__table-scroll">
        <table className="diam-table">
          <thead>
            <tr>
              <th>NAICS</th>
              <th>Title</th>
              <th>PSC</th>
              <th>Status</th>
              <th>Fit</th>
            </tr>
          </thead>
          <tbody>
            {NAICS.map(r => (
              <tr key={r.code}>
                <td className="mono">{r.code}</td>
                <td>{r.title}</td>
                <td className="mono">{r.psc}</td>
                <td>
                  {r.status === 'registered'
                    ? <><Pip tone="active"/>Registered</>
                    : <><Pip tone="pending"/>Target ★</>}
                </td>
                <td className="diam-table__fit">{r.fit}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>

      <aside className="diam-creds">
        <div className="diam-creds__head">
          <span className="label">Socioeconomic representations</span>
        </div>
        <ul className="diam-creds__list">
          {Creds.map(c => (
            <li key={c.k} className="diam-creds__row is-held">
              <span className="diam-creds__mark" aria-hidden="true">●</span>
              <span className="diam-creds__name">{c.k}</span>
              <span className="diam-creds__note fine">{c.note}</span>
            </li>
          ))}
        </ul>
        <div className="diam-creds__foot fine">
          We represent only what is verifiable.
        </div>
      </aside>
    </div>
  </section>
);
