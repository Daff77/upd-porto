import { useEffect, useRef, useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { CERTIFICATES } from '../content/experience';
import { ProjectMediaViewer } from './ProjectMediaViewer';
import '../assets/certificates.css';

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  month: 'short', year: 'numeric', timeZone: 'UTC',
});

const slides = CERTIFICATES.map(({ file, title, issuer, date, verification, image }) => {
  const original = `/certificates/${file}.${image ? 'png' : 'pdf'}`;
  const preview = `/certificates/previews/${file}`;
  return {
    title, issuer, date, original, image,
    src: image ? original : preview + '.jpg',
    thumb: preview + '-thumb.jpg',
    alt: `${title} certificate from ${issuer}`,
    caption: `${title} · ${issuer}`,
    verify: verification && 'https://www.dicoding.com/certificates/' + verification,
  };
});

const arrow = 'grid h-11 w-11 place-items-center rounded-full enabled:hover:bg-card-hover dark:enabled:hover:bg-dark-card disabled:opacity-30';

export function CertificateGallery() {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });
  const current = slides[index];

  useEffect(() => {
    const el = track.current!;
    function update() {
      const start = el.scrollLeft <= 1;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
      setEdges(prev => prev.start === start && prev.end === end ? prev : { start, end });
    }
    const resize = new ResizeObserver(update);
    resize.observe(el);
    el.addEventListener('scroll', update, { passive: true });
    return () => {
      resize.disconnect();
      el.removeEventListener('scroll', update);
    };
  }, []);

  function move(direction: number) {
    const el = track.current!;
    const stride = el.firstElementChild!.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap);
    el.scrollBy({ left: direction * stride });
  }

  return (
    <section id="certificates" aria-labelledby="certificates-heading" aria-roledescription="carousel" className="scroll-mt-8">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 id="certificates-heading" className="font-display text-xl font-medium tracking-tight sm:text-2xl">
          Selected certificates
        </h2>
        <div className="-mr-2 flex shrink-0">
          <button type="button" className={arrow} disabled={edges.start} aria-label="Previous certificates" onClick={() => move(-1)}>
            <FiArrowLeft size={19} />
          </button>
          <button type="button" className={arrow} disabled={edges.end} aria-label="Next certificates" onClick={() => move(1)}>
            <FiArrowRight size={19} />
          </button>
        </div>
      </div>
      <ProjectMediaViewer slides={slides} index={index} onSelect={setIndex}
        viewerLabel="Certificate viewer" showControls={false}
        imageActions={
          <div className="flex justify-center gap-6 pt-2 text-sm">
            <a href={current.original} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 py-2 hover:underline">
              {current.image ? 'Open original' : 'Open PDF'} <FiArrowUpRight aria-hidden="true" />
            </a>
            {current.verify && (
              <a href={current.verify} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 py-2 hover:underline">
                Verify on Dicoding <FiArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        }>
        {open => (
          <ul ref={track} className="certificate-track flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain motion-safe:scroll-smooth">
            {slides.map((slide, i) => (
              <li key={slide.src} className="min-w-0 shrink-0 snap-start">
                <button type="button" className="group block w-full rounded-2xl text-left focus-visible:outline-offset-[-3px]"
                  aria-haspopup="dialog" aria-label={'Preview ' + slide.alt}
                  onClick={() => { setIndex(i); open(); }}>
                  <span className="certificate-frame">
                    <img src={slide.thumb} alt="" loading="lazy" decoding="async" draggable={false} />
                  </span>
                  <span className="mt-3 block text-base font-medium leading-snug tracking-tight group-hover:underline underline-offset-4">
                    {slide.title}
                  </span>
                </button>
                <p className="mt-1 text-sm text-text-secondary dark:text-dark-text-secondary">
                  {slide.issuer} &middot; <time dateTime={slide.date}>
                    {slide.date.length === 4 ? slide.date : dateFormat.format(new Date(slide.date))}
                  </time>
                </p>
              </li>
            ))}
          </ul>
        )}
      </ProjectMediaViewer>
    </section>
  );
}
