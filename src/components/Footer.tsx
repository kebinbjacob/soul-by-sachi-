import { siteConfig } from '../data/siteConfig';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__closing serif-heading">
          {siteConfig.footer.closingWords}
        </p>

        <div className="site-footer__meta">
          <span className="site-footer__brand">{siteConfig.brand.name}</span>
          <span className="site-footer__copyright">
            {siteConfig.footer.copyright}
          </span>
        </div>
      </div>
    </footer>
  );
}
