import { useEffect, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import type { StoryPlate } from '../data/stories';
import { ExhibitionPlate } from './ExhibitionPlate';
import './Lightbox.css';

interface LightboxProps {
  plates: StoryPlate[];
  activeIndex: number | null;
  storyTitle: string;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function Lightbox({
  plates,
  activeIndex,
  storyTitle,
  onClose,
  onSelectIndex,
}: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && activeIndex < plates.length - 1) {
        onSelectIndex(activeIndex + 1);
      } else if (event.key === 'ArrowLeft' && activeIndex > 0) {
        onSelectIndex(activeIndex - 1);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, plates.length, onClose, onSelectIndex]);

  if (activeIndex === null) return null;

  const currentPlate = plates[activeIndex];
  if (!currentPlate) return null;

  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < plates.length - 1;
  const [ratioW, ratioH] = currentPlate.aspectRatio.split('/').map(Number);
  const plateRatio = ratioW && ratioH ? ratioW / ratioH : 1;

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${storyTitle} — ${currentPlate.plateNumber}`}
    >
      <div className="lightbox__backdrop" onClick={onClose} />

      <div className="lightbox__frame">
        <div className="lightbox__top">
          <span className="lightbox__caption">
            {storyTitle} &mdash; {currentPlate.plateNumber}
          </span>
          <button
            type="button"
            className="lightbox__control"
            onClick={onClose}
            aria-label="Close photograph view"
          >
            Close
          </button>
        </div>

        <div className="lightbox__stage">
          <div
            className="lightbox__plate-wrap"
            style={{ '--plate-ratio': plateRatio } as CSSProperties}
          >
            <ExhibitionPlate
              src={currentPlate.src}
              alt={currentPlate.alt}
              aspectRatio={currentPlate.aspectRatio}
              tone={currentPlate.tone}
              label={currentPlate.plateNumber}
              priority
            />
          </div>
        </div>

        <div className="lightbox__bottom">
          <button
            type="button"
            className="lightbox__control"
            onClick={() => hasPrev && onSelectIndex(activeIndex - 1)}
            disabled={!hasPrev}
          >
            Previous
          </button>
          <span className="lightbox__counter">
            {activeIndex + 1} / {plates.length}
          </span>
          <button
            type="button"
            className="lightbox__control"
            onClick={() => hasNext && onSelectIndex(activeIndex + 1)}
            disabled={!hasNext}
          >
            Next
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
