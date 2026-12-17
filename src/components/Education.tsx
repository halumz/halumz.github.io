import { EducationItem } from '../models/Section';

interface EducationProps extends EducationItem {
  showResult: boolean;
}

const Education = ({
  title,
  period,
  result,
  organization,
  showResult,
}: EducationProps) => (
  <div>
    <p>
      <strong>{title}</strong> · {organization}
    </p>
    <p className="text-sm text-colorText/70">
      {period}
      {showResult && ` · ${result}`}
    </p>
  </div>
);

export default Education;
