import React from 'react';
import { Link, NavLink } from 'react-router-dom';
// verkleinerte Kopie (208 px) von logo.png; angezeigt wird es mit 48–68 px
import logo from '../../assets/logo-208.png';

const links = [
  { to: '/', label: 'Start', end: true },
  { to: '/training', label: 'Training' },
  { to: '/ueber_uns', label: 'Über uns' },
  { to: '/warumschach', label: 'Warum Schach?' },
  { to: '/kontakt', label: 'Kontakt', cta: true },
];

function Header() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link
          to="/"
          className="logo-badge"
          aria-label="Startseite – Schachverein Dettingen/Erms e.V."
        >
          <img src={logo} alt="Logo Schachverein Dettingen/Erms e.V." width="68" height="68" />
        </Link>
        <nav aria-label="Hauptnavigation" className="site-nav">
          {links.map(({ to, label, end, cta }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                [cta ? 'nav-cta' : '', isActive ? 'active' : ''].filter(Boolean).join(' ')
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
