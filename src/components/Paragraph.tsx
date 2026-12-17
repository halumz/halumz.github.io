import { ParagraphItem } from '../models/Section';

interface ParagraphProps extends ParagraphItem {
  bullet?: boolean;
}

const Paragraph = ({ details, bullet }: ParagraphProps) => (
  <div className="flex text-justify">
    {bullet && (
      <p className="pr-2">
        <strong>•</strong>
      </p>
    )}
    <p>{details}</p>
  </div>
);

export default Paragraph;
