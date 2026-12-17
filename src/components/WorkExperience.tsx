import { WorkItem } from '../models/Section';
import CardHolder from './CardHolder';

const WorkExperience = ({
  link,
  organization,
  details,
  workRole,
  period,
}: WorkItem) => (
  <CardHolder>
    <a target="_blank" rel="noopener noreferrer" href={link}>
      <p>
        <strong>{`${workRole} | ${organization}`}</strong>
      </p>
      <p>{period}</p>
      <p className="text-justify">{details}</p>
    </a>
  </CardHolder>
);

export default WorkExperience;
