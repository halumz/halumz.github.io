import { Reveal } from 'react-awesome-reveal';
import Paragraph from './Paragraph';
import Skill from './Skill';
import WorkExperience from './WorkExperience';
import Portfolio from './Portfolio';
import Education from './Education';
import ExternalLink from './ExternalLink';
import { Section } from '../models/Section';

const renderItems = (section: Section) => {
  switch (section.type) {
    case 'paragraph':
      return section.items.map((item) => (
        <Paragraph {...item} bullet={section.bullets} />
      ));
    case 'skills':
      return section.items.map((item) => <Skill {...item} />);
    case 'work':
      return section.items.map((item) => <WorkExperience {...item} />);
    case 'projects':
      return section.items.map((item) => <Portfolio {...item} />);
    case 'education':
      return section.items.map((item) => (
        <Education {...item} showResult={section.showResults !== false} />
      ));
    case 'links':
      return section.items.map((item) => <ExternalLink {...item} />);
  }
};

const itemsLayout: Record<Section['type'], string> = {
  paragraph: 'flex flex-col gap-2',
  skills: 'flex flex-col gap-2',
  work: 'flex flex-col gap-3',
  projects: 'flex flex-col gap-3',
  education: 'flex flex-col gap-3',
  links: 'flex flex-wrap justify-center gap-5 py-1',
};

const Configuration = ({ section }: { section: Section }) => (
  <section
    aria-labelledby={`${section.id}-title`}
    className="w-full rounded-lg bg-secondary p-5 shadow-sm md:p-6"
  >
    <h2
      id={`${section.id}-title`}
      className="mb-4 border-b border-colorText/15 pb-2 text-lg font-bold"
    >
      {section.title}
    </h2>
    <div className={itemsLayout[section.type]}>
      {renderItems(section).map((item, index) => (
        <Reveal key={index} from={{ opacity: 0, y: '100%' }} duration={300}>
          {item}
        </Reveal>
      ))}
    </div>
  </section>
);

export default Configuration;
