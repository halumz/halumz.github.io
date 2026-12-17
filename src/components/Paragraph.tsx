import { ParagraphItem } from '../models/Section';

interface ParagraphProps extends ParagraphItem {
  bullet?: boolean;
}

const Paragraph = ({ details, bullet }: ParagraphProps) => (
  <p className="flex gap-2 leading-relaxed">
    {bullet && <span aria-hidden>•</span>}
    <span>{details}</span>
  </p>
);

export default Paragraph;
