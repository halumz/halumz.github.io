import { Reveal } from 'react-awesome-reveal';
import { myself } from '../configs';

interface HeaderProps {
  // collapse to the name only (mobile, after scrolling)
  compact: boolean;
}

const Header = ({ compact }: HeaderProps) => (
  <Reveal from={{ y: '-100%' }} duration={1000}>
    <header className="flex w-screen flex-col items-center gap-1 bg-secondary px-16 py-2 shadow-sm">
      <h1 className="text-center text-lg font-bold">{myself.name}</h1>
      <div
        className={`flex flex-col items-center gap-1 ${compact ? 'max-md:hidden' : ''}`}
      >
        <p className="text-center">{myself.profession}</p>
        <p className="text-center">
          <a className="hover:text-blue-500" href={`mailto:${myself.email}`}>
            {myself.email}
          </a>
          <span aria-hidden className="hidden px-2 md:inline-block">
            |
          </span>
          <br className="md:hidden" />
          <span>{myself.location}</span>
        </p>
      </div>
    </header>
  </Reveal>
);

export default Header;
