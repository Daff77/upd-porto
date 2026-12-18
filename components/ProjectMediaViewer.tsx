import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useSwipeable } from 'react-swipeable';
import {
  FiChevronLeft,
  FiChevronRight,
  FiMaximize2,
  FiPlayCircle,
  FiX,
  FiZoomIn,
  FiZoomOut,
} from 'react-icons/fi';
import type { ProjectMedia } from '../types';

const control = 'grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-white/15';

export function ProjectMediaViewer({
  slides,
  index,
  onSelect,
  tour,
  imageActions,
  viewerLabel = 'Screenshot viewer',
  showControls = true,
  children,
}: {
  slides: ProjectMedia[];
  index: number;
  onSelect: (index: number) => void;
  tour?: string;
  imageActions?: React.ReactNode;
  viewerLabel?: string;
  showControls?: boolean;
  children: (open: () => void) => React.ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<'image' | 'video'>();
  const [zoom, setZoom] = useState(false);
  const close = () => {
    setMode(undefined);
    setZoom(false);
  };
  const slide = slides[index];

  useLayoutEffect(() => {
    if (!mode) return;
    const panel = dialog.current!;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    panel.showModal();
    return () => {
      document.documentElement.style.overflow = previous;
      panel.close();
    };
  }, [mode]);

  function step(delta: number) {
    setZoom(false);
    onSelect((index + delta + slides.length) % slides.length);
  }

  const swipe = useSwipeable({
    delta: 45,
    onSwipedLeft: () => { if (!zoom) step(1); },
    onSwipedRight: () => { if (!zoom) step(-1); },
  });

  return (
    <>
      {children(() => setMode('image'))}
      {showControls && (
        <div className="flex flex-wrap items-center justify-center gap-x-5 text-sm font-medium">
          {tour && (
            <button
              type="button"
              onClick={() => setMode('video')}
              className="inline-flex min-h-11 items-center gap-2 hover:underline"
            >
              <FiPlayCircle aria-hidden="true" /> Watch screen tour
            </button>
          )}
          <button
            type="button"
            onClick={() => setMode('image')}
            className="inline-flex min-h-11 items-center gap-2 hover:underline"
          >
            <FiMaximize2 aria-hidden="true" /> Full screen
          </button>
        </div>
      )}
      {mode &&
        createPortal(
          <dialog
            ref={dialog}
            aria-label={mode === 'video' ? 'Video tour of project screenshots' : viewerLabel}
            data-lenis-prevent
            className="m-auto h-[100dvh] max-h-none w-full max-w-none bg-neutral-950 text-white backdrop:bg-black"
            onCancel={(e) => {
              e.preventDefault();
              close();
            }}
            onKeyDown={(e) => {
              if (mode !== 'image' || e.altKey) return;
              if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                e.preventDefault();
                step(e.key === 'ArrowLeft' ? -1 : 1);
              }
            }}
          >
            <div className="flex h-full flex-col p-3 sm:p-5">
              <div className="flex items-center gap-2">
                <p className="mr-auto px-2 text-sm" aria-live="polite">
                  {mode === 'video' ? 'Screen tour · Project screenshots' : slide.caption || slide.alt}
                </p>
                {mode === 'image' && (
                  <button
                    type="button"
                    className={control}
                    aria-label={zoom ? 'Zoom out' : 'Zoom in'}
                    onClick={() => setZoom(!zoom)}
                  >
                    {zoom ? <FiZoomOut /> : <FiZoomIn />}
                  </button>
                )}
                <button type="button" className={control} aria-label="Close viewer" onClick={close}>
                  <FiX size={24} />
                </button>
              </div>
              {mode === 'video' ? (
                <video
                  src={tour}
                  controls
                  autoPlay
                  playsInline
                  className="min-h-0 w-full flex-1"
                  aria-label="Silent tour of the screenshots in the project gallery"
                />
              ) : (
                <>
                  <div
                    {...swipe}
                    key={slide.src}
                    className="min-h-0 flex-1 overflow-auto overscroll-contain"
                    tabIndex={zoom ? 0 : -1}
                  >
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      onClick={() => setZoom(!zoom)}
                      className={
                        zoom
                          ? 'mx-auto min-w-[140%] max-w-none cursor-zoom-out'
                          : 'h-full w-full cursor-zoom-in object-contain'
                      }
                    />
                  </div>
                  {imageActions}
                  <div className="flex items-center justify-center gap-5">
                    <button
                      type="button"
                      className={control}
                      onClick={() => step(-1)}
                      aria-label="Previous image"
                    >
                      <FiChevronLeft size={24} />
                    </button>
                    <span className="text-sm tabular-nums">
                      {index + 1} / {slides.length}
                    </span>
                    <button type="button" className={control} onClick={() => step(1)} aria-label="Next image">
                      <FiChevronRight size={24} />
                    </button>
                  </div>
                </>
              )}
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
