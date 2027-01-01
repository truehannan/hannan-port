import { HiExternalLink } from 'react-icons/hi';
import { FaGithub, FaInfoCircle } from 'react-icons/fa';
import { LuConstruction } from 'react-icons/lu';
import { RiGitRepositoryPrivateLine } from 'react-icons/ri';
import { resolveIcon } from '../../manifest';
import type { VentureManifest } from '../../manifest/types';
import './Venture.css';

export default function VentureCard({
  name,
  desc,
  banner,
  tech,
  github,
  live,
  stats,
  sponsorIcon,
  sponsorLabel,
  demoWarning,
  isUnderDevelopment,
  isPrivate,
}: VentureManifest) {
  const SponsorIcon = resolveIcon(sponsorIcon);

  return (
    <div className="project-card">
      <div className="banner">
        <img src={banner} alt={name} loading="lazy" decoding="async" />
        {stats && (
          <div className="stats-badge">
            <span className="stats-text">{stats}</span>
          </div>
        )}
        {SponsorIcon && (
          <div className="sponsor-badge">
            <span className="sponsor-text">
              {sponsorLabel ?? 'Sponsored By'}
            </span>
            <SponsorIcon className="sponsor-icon" />
          </div>
        )}
      </div>
      <div className="project-details">
        <div className="project-header-row">
          <div className="project-name">
            {name}
            {demoWarning && (
              <div className="demo-warning-container yellow">
                <FaInfoCircle className="demo-warning-icon" />
                <div className="demo-warning-tooltip">
                  <p>Live demo might not work properly</p>
                  <p>Check GitHub for code and setup instructions</p>
                </div>
              </div>
            )}
            {isUnderDevelopment && (
              <div className="demo-warning-container green">
                <LuConstruction className="demo-warning-icon" />
                <div className="demo-warning-tooltip">
                  <p>Functionality might not work properly</p>
                  <p>This venture is currently under development</p>
                </div>
              </div>
            )}
            {isPrivate && (
              <div className="demo-warning-container green">
                <RiGitRepositoryPrivateLine className="demo-warning-icon" />
                <div className="demo-warning-tooltip">
                  <p>This is a private venture</p>
                  <p>Github Repo/ Code is not available for this venture</p>
                </div>
              </div>
            )}
          </div>
          <div className="project-link-icons">
            {live && (
              <a
                className="project-pill"
                href={live}
                target="_blank"
                rel="noopener noreferrer"
              >
                <HiExternalLink />
                Live
              </a>
            )}
            <a
              className="project-pill"
              href={github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
              GitHub
            </a>
          </div>
        </div>
        <div className="project-desc">{desc}</div>
        <span className="project-tech-label">Technologies Used:</span>
        <div className="project-tech">
          {tech.map((item, idx) => (
            <span key={idx}>{item}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
