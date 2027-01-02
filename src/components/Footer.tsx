import { Link } from 'react-router-dom';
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
          <Link
            to="/"
            className="site-footer__brand"
            aria-label={siteConfig.brand.name}
          >
            <img
              src="/signature.png"
              alt={siteConfig.brand.name}
              draggable={false}
              className="site-footer__logo"
            />
          </Link>
          <span className="site-footer__copyright">
            {siteConfig.footer.copyright}
          </span>
        </div>
      </div>
    </footer>
  );
}
