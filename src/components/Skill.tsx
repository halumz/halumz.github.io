import { SkillItem } from '../models/Section';

const Skill = ({ title, skillSet }: SkillItem) => (
  <p className="leading-relaxed">
    <strong>{title}:</strong> {skillSet.join(', ')}
  </p>
);

export default Skill;
