import { ProjectItem } from '../models/Section';
import { ItemLink, ItemTitle } from './ItemLink';

const Portfolio = ({ title, organization, details, link }: ProjectItem) => (
  <ItemLink href={link}>
    <ItemTitle>
      <strong>{title}</strong>
      {organization && (
        <span className="text-colorText/70"> · {organization}</span>
      )}
    </ItemTitle>
    <p className="mt-1 leading-relaxed">{details}</p>
  </ItemLink>
);

export default Portfolio;
