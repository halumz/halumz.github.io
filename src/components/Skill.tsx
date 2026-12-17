import { SkillItem } from '../models/Section';

const Skill = ({ title, skillSet }: SkillItem) => (
  <p className="text-justify">
    <strong className="pr-2">
      {title}
      {':'}
    </strong>
    {skillSet.join(', ')}
  </p>
);

export default Skill;
