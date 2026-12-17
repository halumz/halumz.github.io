import { Reveal } from 'react-awesome-reveal';
import DownloadIcon from '../assets/img/download.svg?react';
import { cvFileName } from '../configs/cvFile';

const iconSize = 30;

// opens the build-time CV PDF in a new tab, where it can be saved
const DownloadPdf = () => (
  <div className="fixed right-5 bottom-5 z-20">
    <Reveal from={{ y: '100%' }} duration={1000}>
      <a
        href={`${import.meta.env.BASE_URL}${cvFileName}`}
        target="_blank"
        rel="noopener noreferrer"
        className="tooltip-above block rounded-full bg-colorText p-3 hover:opacity-60 lg:right-10 lg:bottom-10"
        title="Download PDF"
      >
        <DownloadIcon
          aria-hidden
          width={30}
          height={30}
          className="fill-primary transition-opacity hover:opacity-60"
        />
      </a>
    </Reveal>
  </div>
);

export default DownloadPdf;
export { iconSize };
