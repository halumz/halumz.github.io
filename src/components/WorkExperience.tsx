import { WorkItem } from '../models/Section';
import { ItemLink, ItemTitle } from './ItemLink';

const WorkExperience = ({
  link,
  organization,
  details,
  workRole,
  period,
}: WorkItem) => (
  <ItemLink href={link}>
    <ItemTitle>
      <strong>{workRole}</strong> · {organization}
    </ItemTitle>
    <p className="text-sm text-colorText/70">{period}</p>
    <p className="mt-1 leading-relaxed">{details}</p>
  </ItemLink>
);

export default WorkExperience;
