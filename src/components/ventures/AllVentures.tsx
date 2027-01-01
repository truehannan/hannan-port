import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { allVentures, venturesManifest } from '../../manifest';
import SectionTitle from '../sectionTitle/SectionTitle';
import VentureCard from './VentureCard';
import './Venture.css';

export default function AllVentures() {
  return (
    <section className="project-section">
      <SectionTitle>{venturesManifest.allSectionTitle}</SectionTitle>
      {allVentures.map((venture) => (
        <VentureCard key={venture.name} {...venture} />
      ))}

      <div className="view-all-projects">
        <Link to="/" className="view-all-btn" aria-label="back to home">
          <HiArrowLeft className="arrow-icon" />
          <span>Back to Home</span>
        </Link>
        <Link to="/blogs" className="view-all-btn" aria-label="View Blogs">
          <span>View Blogs</span>
          <HiArrowRight className="arrow-icon" />
        </Link>
      </div>
    </section>
  );
}
