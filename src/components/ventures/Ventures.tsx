import { HiArrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { featuredVentures, venturesManifest } from '../../manifest';
import SectionTitle from '../sectionTitle/SectionTitle';
import VentureCard from './VentureCard';
import './Venture.css';

export default function Ventures() {
  return (
    <section className="project-section">
      <SectionTitle>{venturesManifest.sectionTitle}</SectionTitle>
      {featuredVentures.map((venture) => (
        <VentureCard key={venture.name} {...venture} />
      ))}

      <div className="view-all-projects right-side">
        <Link
          to="/ventures"
          className="view-all-btn"
          aria-label={venturesManifest.moreLabel}
        >
          <span>{venturesManifest.moreLabel}</span>
          <HiArrowRight className="arrow-icon" />
        </Link>
      </div>
    </section>
  );
}
