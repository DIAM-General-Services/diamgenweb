import { Icon } from './Icons';

export const Footer = () => (
  <footer className="diam-footer">
    <div className="diam-footer__top">
      <div className="diam-footer__brand">
        <img src="/DIAMLogoHorizontal-sharp-reverse.png"
             alt="DIAM General Services"
             className="diam-footer__wordmark" />
        <div className="diam-footer__tag fine">
          A federal services prime — facilities, grounds, and administrative
          buys, performed by vetted local subcontractors under DIAM's
          management.
        </div>
      </div>

      <div className="diam-footer__creds">
        <div className="diam-footer__cred">
          <div className="diam-footer__cred-mark">
            <Icon name="shield-check" size={20} />
          </div>
          <div className="diam-footer__cred-text">
            <div className="label">Verified</div>
            <div>Veteran-Owned Small Business</div>
            <div className="fine">SBA VetCert · UEI J8M3S5QBBCA1</div>
          </div>
        </div>
        <div className="diam-footer__cred">
          <div className="diam-footer__cred-mark">
            <Icon name="check-circle" size={20} />
          </div>
          <div className="diam-footer__cred-text">
            <div className="label">Registered</div>
            <div>SAM · All Awards</div>
            <div className="fine">Renewal in process</div>
          </div>
        </div>
        <div className="diam-footer__cred">
          <div className="diam-footer__cred-mark">
            <Icon name="flag" size={20} />
          </div>
          <div className="diam-footer__cred-text">
            <div className="label">State</div>
            <div>Texas · est. 2024</div>
            <div className="fine">Corpus Christi, TX</div>
          </div>
        </div>
      </div>
    </div>

    <div className="diam-footer__rule"></div>

    <div className="diam-footer__bot">
      <div className="diam-footer__copy fine">
        © DIAM General Services, LLC. All rights reserved.
        The technology line of business operates as Govcraft (DBA).
      </div>
      <div className="diam-footer__links fine">
        <a href="#capabilities">Capabilities</a>
        <a href="#vehicles">Vehicles &amp; codes</a>
        <a href="#contact">Contact</a>
      </div>
    </div>
  </footer>
);
