import { NavLink, Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import './Header.css';

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link
          to="/"
          className="site-header__wordmark"
          aria-label={siteConfig.brand.name}
        >
          <img
            src="/signature.png"
            alt={siteConfig.brand.name}
            draggable={false}
            className="site-header__logo"
          />
        </Link>

        <nav className="site-header__nav" aria-label="Primary">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `site-header__link ${isActive ? 'is-active' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `site-header__link ${isActive ? 'is-active' : ''}`
            }
          >
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
