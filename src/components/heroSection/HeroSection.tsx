import React, { useEffect, useMemo, useState } from 'react';
import { BsFillArrowThroughHeartFill } from 'react-icons/bs';
import { GrLocation } from 'react-icons/gr';
import { HiQrCode, HiUser } from 'react-icons/hi2';
import { LuTimer } from 'react-icons/lu';
import { RiVerifiedBadgeFill } from 'react-icons/ri';
import {
  getDecorationByFilename,
  getDecorationFilename,
  getTodaysDecoration,
  heroSocialLinks,
  resolveIcon,
  site,
} from '../../manifest';
import Tooltip from '../tooltip/Tooltip';

import './HeroSection.css';

const LiveClock = React.memo(function LiveClock() {
  const [time, setTime] = React.useState(() => new Date());

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const { hms, ampm } = useMemo(() => {
    const locale = navigator.language || 'en-US';
    const options = {
      hour: '2-digit' as const,
      minute: '2-digit' as const,
      second: '2-digit' as const,
      hour12: true,
    };
    const timeString = time.toLocaleTimeString(locale, options);
    const [h, ap] = timeString.split(/\s/);
    return {
      hms: h,
      ampm: ap || '',
    };
  }, [time]);

  return (
    <span className="hero-section-profile-meta">
      <LuTimer />
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'flex-end',
          marginLeft: 4,
        }}
      >
        <span>{hms}</span>
        <span style={{ marginLeft: '8px', alignSelf: 'flex-end' }}>{ampm}</span>
      </span>
    </span>
  );
});

export default function HeroSection() {
  const [currentDecoration, setCurrentDecoration] = useState(
    getDecorationFilename(),
  );
  const [imgLoaded, setImgLoaded] = useState(false);
  const [decorationInfo, setDecorationInfo] = useState(getTodaysDecoration());
  const [showQR, setShowQR] = useState(false);

  useEffect(() => {
    const loadDecoration = async () => {
      const filename = getDecorationFilename();
      setCurrentDecoration(filename);
      setDecorationInfo(getDecorationByFilename(filename));
    };
    loadDecoration();
  }, []);

  const handleQrToggle = () => {
    setShowQR((prev) => !prev);
  };

  return (
    <div className="hero-section-banner-outer">
      <div className="hero-section-profile">
        <div className="hero-section-avatar-wrapper">
          <div className="user-image hero-section-avatar">
            <img
              src={showQR ? site.qrCode : site.avatar}
              alt={
                showQR ? `${site.name} contact QR code` : `${site.name} profile`
              }
              style={{
                transition: 'opacity 0.3s ease',
                backgroundColor: '#1F1F23',
                borderRadius: '10px',
              }}
            />
            <button
              type="button"
              className="qr-toggle-btn"
              onClick={handleQrToggle}
              aria-label={
                showQR ? 'Show profile photo' : 'Show contact QR code'
              }
              aria-pressed={showQR}
            >
              {showQR ? <HiUser /> : <HiQrCode />}
            </button>
            {!showQR && (
              <div
                className="decoration"
                style={{ visibility: imgLoaded ? 'visible' : 'hidden' }}
              >
                <img
                  src={currentDecoration}
                  alt={decorationInfo.name}
                  onLoad={() => setImgLoaded(true)}
                  onError={() => setImgLoaded(false)}
                />
              </div>
            )}
          </div>
        </div>
        <div className="hero-section-profile-info">
          <div className="hero-section-profile-main">
            <div className="hero-section-profile-name-row">
              <h1 className="hero-section-profile-name">
                {site.name}{' '}
                {site.heartTooltip && (
                  <Tooltip text={site.heartTooltip} position="right">
                    <span className="heart">
                      <BsFillArrowThroughHeartFill color="red" size={18} />
                    </span>
                  </Tooltip>
                )}
              </h1>
            </div>
            <div className="hero-section-profile-username">
              <a
                href={site.usernameUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                @{site.username}
              </a>
            </div>
            {site.currentlyBuilding && (
              <div className="hero-section-profile-status-row">
                <span
                  className="availability-text"
                  onClick={() => {
                    window.open(site.currentlyBuilding?.url, '_blank');
                  }}
                  style={{
                    cursor: 'pointer',
                    fontWeight: '700',
                    color: '#fff',
                    textDecoration: 'underline',
                    fontSize: '1em',
                    marginLeft: 4,
                  }}
                >
                  <Tooltip
                    text={site.currentlyBuilding.tooltip}
                    position="bottom"
                  >
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}
                    >
                      {site.currentlyBuilding.text}{' '}
                      {site.currentlyBuilding.logo && (
                        <img src={site.currentlyBuilding.logo} height="15px" />
                      )}
                    </span>
                  </Tooltip>
                </span>
              </div>
            )}
            <div className="hero-section-profile-meta-row">
              <span className="hero-section-profile-meta">
                <GrLocation /> {site.location}
              </span>
              <span className="hero-section-profile-dot">•</span>
              <LiveClock />
            </div>
          </div>
        </div>
      </div>
      <div className="hero-section container">
        <div className="about-me">
          <div className="about-me-content">
            <ul className="about-bio">
              {site.bio.map((line, lineIdx) => (
                <li className="about-bio-item" key={lineIdx}>
                  <span className="about-bio-marker" />
                  <span>
                    {line.map((segment, segmentIdx) =>
                      segment.highlight ? (
                        <span className="bio-highlight" key={segmentIdx}>
                          {segment.text}
                        </span>
                      ) : (
                        <span key={segmentIdx}>{segment.text}</span>
                      ),
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-divider" />

          <div className="community-links">
            {site.communityCards.map((card) => {
              const Icon = resolveIcon(card.icon);
              const shared = {
                href: card.url,
                target: '_blank',
                rel: 'noopener noreferrer',
                className:
                  card.variant === 'twitter'
                    ? 'twitter-card'
                    : 'discord-invite',
              } as const;

              if (card.variant === 'twitter') {
                return (
                  <a {...shared} key={card.url}>
                    <div className="twitter-card-left">
                      {Icon && <Icon className="twitter-icon" />}
                    </div>
                    <div className="twitter-card-middle">
                      <span className="twitter-name">
                        {card.title}{' '}
                        {card.verified && (
                          <RiVerifiedBadgeFill color="#1D9BF0" />
                        )}
                      </span>
                      <span className="twitter-handle">{card.subtitle}</span>
                    </div>
                    <div className="twitter-card-right">
                      <span className="twitter-follow-btn">{card.cta}</span>
                    </div>
                  </a>
                );
              }

              return (
                <a {...shared} key={card.url}>
                  <div className="discord-invite-left">
                    {Icon ? (
                      <Icon className="discord-server-logo" />
                    ) : (
                      card.image && (
                        <img
                          src={card.image}
                          alt={card.title}
                          className="discord-server-logo"
                        />
                      )
                    )}
                  </div>
                  <div className="discord-invite-middle">
                    <span className="discord-server-name">{card.title}</span>
                    <span className="discord-server-stats">
                      <span className="discord-online-dot" />
                      <span>{card.subtitle}</span>
                    </span>
                  </div>
                  <div className="discord-invite-right">
                    <span className="discord-join-btn">{card.cta}</span>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="contact-me">
            <Tooltip text={site.contact.buttonTooltip} position="top">
              <a className="contact-btn" href={`mailto:${site.email}`}>
                <svg
                  height="1em"
                  width="1em"
                  viewBox="0 0 18 18"
                  xmlns="http://www.w3.org/2000/svg"
                  style={{ marginRight: '6px' }}
                >
                  <g fill="#737373">
                    <path
                      d="M14.75 6H3.25C2.8359 6 2.5 6.3359 2.5 6.75V13.25C2.5 14.7666 3.7334 16 5.25 16H12.75C14.2666 16 15.5 14.7666 15.5 13.25V6.75C15.5 6.3359 15.1641 6 14.75 6Z"
                      fill="#737373"
                      opacity="0.4"
                    ></path>
                    <path
                      d="M2.58841 6.86181C1.73781 6.86181 0.989809 6.23921 0.858909 5.37351L0.634311 3.89061C0.490311 2.93601 1.14941 2.04251 2.10311 1.89791L14.4624 0.0288128C15.4238 -0.111287 16.3105 0.543913 16.4546 1.49801L16.6792 2.98041C16.8232 3.93501 16.1641 4.82811 15.2104 4.97261L2.85101 6.84221C2.76261 6.85541 2.67481 6.86181 2.58841 6.86181Z"
                      fill="#737373"
                    ></path>
                    <path
                      d="M11.7803 11.0303L9.53029 13.2803C9.38379 13.4268 9.19189 13.5 8.99999 13.5C8.80809 13.5 8.61619 13.4268 8.46969 13.2803L6.21969 11.0303C5.92669 10.7373 5.92669 10.2627 6.21969 9.9698C6.51269 9.6769 6.98729 9.6768 7.28019 9.9698L8.24989 10.9395V8.25C8.24989 7.8359 8.58579 7.5 8.99989 7.5C9.41399 7.5 9.74989 7.8359 9.74989 8.25V10.9395L10.7196 9.9698C11.0126 9.6768 11.4872 9.6768 11.7801 9.9698C12.073 10.2628 12.0733 10.7374 11.7803 11.0303Z"
                      fill="#737373"
                    ></path>
                  </g>
                </svg>
                {site.contact.buttonLabel}
              </a>
            </Tooltip>
            <span>|</span>
            <div className="contact-links">
              {heroSocialLinks.map((link) => {
                const Icon = resolveIcon(link.icon);
                if (!Icon) return null;
                return (
                  <Tooltip key={link.name} text={link.name} position="top">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link-btn"
                    >
                      <span className="contact-link-icon">
                        <Icon />
                      </span>
                    </a>
                  </Tooltip>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
