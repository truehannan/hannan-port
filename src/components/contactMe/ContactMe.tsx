import { resolveIcon, site, socialLinks } from '../../manifest';
import './ContactMe.css';

export default function ContactMe() {
  return (
    <section className="contact-me-section">
      <div className="contact-me-card">
        <h3 className="contact-me-title">{site.contact.heading}</h3>
        <p className="contact-me-description">{site.contact.description}</p>
        <div className="contact-links">
          {socialLinks.map((link) => {
            const Icon = resolveIcon(link.icon);
            if (!Icon) return null;
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-btn"
              >
                <span className="contact-link-icon">
                  <Icon />
                </span>
                {link.name}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
