import { ExternalLinkItem } from '../models/Section';

const ExternalLink = ({ icon: Icon, link, title }: ExternalLinkItem) => (
  <a href={link} target="blank" title={title} className="py-10">
    {typeof Icon === 'string' ? (
      <img
        alt="#"
        src={Icon}
        className="w-[2.1rem] transition-opacity hover:opacity-60"
      />
    ) : (
      <Icon
        width="2.1rem"
        height="2.1rem"
        className="fill-colorText transition-opacity hover:opacity-60"
      />
    )}
  </a>
);

export default ExternalLink;
