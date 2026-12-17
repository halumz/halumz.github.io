import { EducationItem } from '../models/Section';
import CardHolder from './CardHolder';

const Education = ({ title, period, result, organization }: EducationItem) => (
  <CardHolder>
    <p>
      <strong>{title}</strong>
      {' | '}
      {organization}
    </p>
    <p>
      {period}
      {' - '}
      {result}
    </p>
  </CardHolder>
);

export default Education;
