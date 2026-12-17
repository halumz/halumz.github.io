import { ClientProject, WorkItem } from '../models/Section';
import { ItemLink, ItemTitle } from './ItemLink';
import StackTags from './StackTags';

const Project = ({ client, role, period, details, stack }: ClientProject) => (
  <li>
    <p>
      <strong>{client}</strong> · {role}
    </p>
    <p className="text-sm text-colorText/70">{period}</p>
    <p className="mt-1 leading-relaxed">{details}</p>
    <StackTags stack={stack} />
  </li>
);

const WorkExperience = ({
  link,
  organization,
  details,
  workRole,
  period,
  stack,
  projects,
}: WorkItem) => (
  <div>
    <ItemLink href={link}>
      <ItemTitle>
        <strong>{workRole}</strong> · {organization}
      </ItemTitle>
      <p className="text-sm text-colorText/70">{period}</p>
      {details && <p className="mt-1 leading-relaxed">{details}</p>}
      {stack && <StackTags stack={stack} />}
    </ItemLink>
    {/* client projects sit outside the link, on a guide line */}
    {projects && (
      <ul className="mt-2 flex flex-col gap-4 border-l-2 border-colorText/15 pl-4">
        {projects.map((project) => (
          <Project key={project.client} {...project} />
        ))}
      </ul>
    )}
  </div>
);

export default WorkExperience;
