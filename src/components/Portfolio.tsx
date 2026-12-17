import { ProjectItem } from '../models/Section';
import CardHolder from './CardHolder';

const Portfolio = ({ title, organization, details, link }: ProjectItem) => (
  <CardHolder>
    <a target="_blank" rel="noopener noreferrer" href={link}>
      <p>
        <strong>
          {title}
          {organization && <span>{` (${organization})`}</span>}
        </strong>
      </p>
      <p className="text-justify">{details}</p>
    </a>
  </CardHolder>
);

export default Portfolio;
