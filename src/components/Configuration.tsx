import { Reveal } from 'react-awesome-reveal';
import CardHolder from './CardHolder';
import Card from './Card';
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
      return section.items.map((item) => <Education {...item} />);
    case 'links':
      return section.items.map((item) => <ExternalLink {...item} />);
  }
};

const Configuration = ({ section }: { section: Section }) => {
  const showBox = ['work', 'projects', 'education'].includes(section.type);
  const isLink = section.type === 'work' || section.type === 'projects';

  return (
    <Card className="w-full">
      <Card className="bg-bgHolder p-4 font-bold">
        <p>{section.title}</p>
      </Card>

      <div
        className={`${
          section.type === 'links' &&
          'flex justify-center gap-0.5 py-2 lg:gap-1'
        } ${showBox && 'py-2'}`}
      >
        {renderItems(section).map((item, index) => (
          <Reveal key={index} from={{ opacity: 0, y: '100%' }} duration={300}>
            <CardHolder showBox={showBox} isLink={isLink}>
              {item}
            </CardHolder>
          </Reveal>
        ))}
      </div>
    </Card>
  );
};

export default Configuration;
