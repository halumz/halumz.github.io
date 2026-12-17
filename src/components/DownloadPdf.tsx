import { Reveal } from 'react-awesome-reveal';
import DownloadIcon from '../assets/img/download.svg?react';

const iconSize = 30;

const DownloadPdf = () => {
  const onClick = async (event: React.MouseEvent) => {
    event.preventDefault();
    // jsPDF is only needed here, so keep it out of the initial bundle
    const cvModule = await import('../utils/createCV').catch(() => {
      // the chunk is gone after a redeploy: reload to get the current build
      window.location.reload();
    });
    cvModule?.default().save('mashuk_sadman.pdf');
  };

  return (
    <div className="fixed right-5 bottom-5 z-20">
      <Reveal from={{ y: '100%' }} duration={1000}>
        <button
          onClick={onClick}
          className="rounded-full bg-colorText p-3 hover:opacity-60 lg:right-10 lg:bottom-10"
          title="Download PDF"
        >
          <DownloadIcon
            aria-hidden
            width={30}
            height={30}
            className="fill-primary transition-opacity hover:opacity-60"
          />
        </button>
      </Reveal>
    </div>
  );
};

export default DownloadPdf;
export { iconSize };
