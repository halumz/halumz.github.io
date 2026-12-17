import ThemeIcon from '../assets/img/themeSwitcher.svg?react';
import ThemeDarkIcon from '../assets/img/sun.svg?react';
import { iconSize } from './DownloadPdf';
import { Reveal } from 'react-awesome-reveal';

interface ThemeSwitcherProps {
  theme: string;
  updateTheme: () => void;
}

// sits inside the fixed header, vertically centered as it collapses
const ThemeSwitcher = ({ theme, updateTheme }: ThemeSwitcherProps) => {
  const SwitcherIcon = theme === 'light' ? ThemeIcon : ThemeDarkIcon;

  return (
    <button
      onClick={updateTheme}
      title={theme === 'light' ? 'Dark mode' : 'Light mode'}
      className="tooltip-below absolute top-1/2 right-5 -translate-y-1/2 rounded-full fill-colorText lg:right-10"
    >
      <Reveal from={{ y: '-100%' }} duration={1000}>
        <SwitcherIcon
          aria-hidden
          width={iconSize}
          height={iconSize}
          className="fill-colorText transition-opacity hover:opacity-60"
        />
      </Reveal>
    </button>
  );
};

export default ThemeSwitcher;
