import { useEffect, useRef, useState } from 'react';

import Header from './components/Header';
import Configuration from './components/Configuration';
import DownloadPdf from './components/DownloadPdf';
import ThemeSwitcher from './components/ThemeSwitcher';
import { getLocalStorage, saveLocalStorage } from './utils/utility';
import { configuration } from './configs';

function App() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  // a saved choice wins; first-time visitors get their OS theme
  const [theme, setTheme] = useState(() =>
    getLocalStorage(
      'theme',
      window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light',
    ),
  );

  const updateTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    saveLocalStorage('theme', newTheme);
    setTheme(newTheme);
  };

  useEffect(() => {
    setHeaderHeight(headerRef.current?.clientHeight || 0);
  }, []);

  // keep the <body> theme class in sync with state
  useEffect(() => {
    document.body.classList.toggle('light', theme === 'light');
    document.body.classList.toggle('dark', theme !== 'light');
  }, [theme]);

  return (
    <div className="flex w-full flex-col items-center justify-center bg-primary pb-5 text-colorText">
      <div
        ref={headerRef}
        className="fixed top-0 left-0 z-10 flex w-screen flex-col items-center gap-1 pb-2"
      >
        <Header />
      </div>
      <div
        style={{ paddingTop: headerHeight + 10 }}
        className="flex w-full max-w-(--breakpoint-md) flex-col items-center justify-center gap-5 px-3 pt-5"
      >
        {configuration
          .filter(({ hideInApp }) => hideInApp !== true)
          .map((config) => (
            <Configuration key={config.value} {...config} />
          ))}
      </div>
      <DownloadPdf />
      <ThemeSwitcher
        theme={theme}
        updateTheme={updateTheme}
        headerHeight={headerHeight}
      />
    </div>
  );
}

export default App;
