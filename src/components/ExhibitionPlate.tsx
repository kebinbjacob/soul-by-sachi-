import { useEffect, useRef, useState } from 'react';
import type { PlateAspectRatio, PlateTone } from '../data/stories';
import './ExhibitionPlate.css';

interface ExhibitionPlateProps {
  src?: string;
  alt: string;
  aspectRatio: PlateAspectRatio;
  tone: PlateTone;
  label?: string;
  priority?: boolean;
  onClick?: () => void;
}

export function ExhibitionPlate({
  src,
  alt,
  aspectRatio,
  tone,
  label,
  priority = false,
  onClick,
}: ExhibitionPlateProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const showImage = Boolean(src) && !imageError;

  useEffect(() => {
    setImageError(false);
    setImageLoaded(Boolean(imgRef.current?.complete && imgRef.current.naturalWidth > 0));
  }, [src]);

  const content = (
    <div
      className={`exhibition-plate exhibition-plate--${tone} ${
        onClick ? 'is-interactive' : ''
      }`}
      style={{ aspectRatio }}
    >
      {showImage ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          className={`exhibition-plate__image ${imageLoaded ? 'is-loaded' : ''}`}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="exhibition-plate__placeholder" aria-label={alt}>
          <div className="exhibition-plate__mat" />
          {label && <span className="exhibition-plate__label">{label}</span>}
        </div>
      )}
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        className="exhibition-plate__button"
        onClick={onClick}
        aria-label={`View ${alt}`}
      >
        {content}
      </button>
    );
  }

  return content;
}
