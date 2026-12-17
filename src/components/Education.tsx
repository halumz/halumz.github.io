import { EducationItem } from '../models/Section';

const Education = ({ title, period, result, organization }: EducationItem) => (
  <div>
    <p>
      <strong>{title}</strong> · {organization}
    </p>
    <p className="text-sm text-colorText/70">
      {period} · {result}
    </p>
  </div>
);

export default Education;
