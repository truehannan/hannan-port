import { NavLink } from 'react-router-dom';
import { site } from '../../manifest';
import Tooltip from '../tooltip/Tooltip';

import './Navbar.css';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <nav className="navbar-links">
          {site.nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? 'navbar-link navbar-link-active' : 'navbar-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {site.template.repoUrl && (
          <Tooltip text="Give A Star Please" position="bottom">
            <a
              href={site.template.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-star"
              aria-label="Star this portfolio on GitHub"
            >
              <img src="/images/star.png" alt="" className="navbar-star-icon" />
              <span>{site.template.repoLabel ?? 'Open-source'}</span>
            </a>
          </Tooltip>
        )}
      </div>
    </header>
  );
}
