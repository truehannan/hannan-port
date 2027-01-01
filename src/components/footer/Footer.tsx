import { useEffect, useState } from 'react';
import { site } from '../../manifest';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

function getZonedTime(): string {
  const now = new Date();
  const formatted = new Intl.DateTimeFormat('en-GB', {
    timeZone: site.footer.timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);
  return `${formatted} ${site.footer.timeZoneLabel}`;
}

export default function Footer() {
  const [zonedTime, setZonedTime] = useState<string>(() => getZonedTime());

  useEffect(() => {
    const interval = setInterval(() => setZonedTime(getZonedTime()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-quote">"{site.footer.quote}"</div>
        <div className="footer-info">
          <div className="footer-made">{site.footer.madeWith}</div>
          <div className="footer-bottom">
            <span className="footer-copyright">
              {CURRENT_YEAR}
              {site.footer.copyright}
            </span>
            <span className="footer-visitors">{zonedTime}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
