import { lazy, Suspense, useState } from 'react';
import { RiShareBoxFill } from 'react-icons/ri';
import { experience } from '../../manifest';
import SectionTitle from '../sectionTitle/SectionTitle';
import ExperienceCard from './ExperienceCard';
import './Experience.css';

const Calendar = lazy(() => import('../calendar/Calendar'));

export default function Experience() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  return (
    <div>
      <section className="experience-section">
        <SectionTitle>{experience.sectionTitle}</SectionTitle>
        <div className="exp-timeline-container">
          <div className="exp-timeline-line" />
          {experience.items.map((item, index) => (
            <ExperienceCard
              key={`${item.company}-${index}`}
              company={item.company}
              role={item.role}
              dates={item.dates}
              status={item.status}
              location={item.location}
              logoUrl={item.logoUrl}
              links={(item.links ?? []).map((url) => ({
                url,
                icon: <RiShareBoxFill />,
              }))}
              description={item.description}
              isExpanded={expandedIdx === index}
              onToggle={() =>
                setExpandedIdx(expandedIdx === index ? null : index)
              }
            />
          ))}
        </div>
        <Suspense fallback={null}>
          <Calendar />
        </Suspense>
      </section>
    </div>
  );
}
