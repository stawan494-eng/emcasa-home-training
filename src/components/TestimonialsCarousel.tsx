import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { TransformationItem } from '../data/landingContent';
import { ResilientImage } from './ResilientImage';

interface TestimonialsCarouselProps {
  items: TransformationItem[];
}

const CUBE_FACES = [0, 90, 180, 270] as const;

function TestimonialCardContent({ item }: { item: TransformationItem }) {
  return (
    <>
      <div className="aspect-[9/10] w-full overflow-hidden bg-purple-100">
        <ResilientImage
          src={item.image}
          alt={item.alt}
          loading="eager"
          className="h-full w-full object-cover"
          fallbackTitle={item.caption}
          fallbackSubtitle={item.result}
          aspectClass="h-full w-full"
        />
      </div>
      <div className="px-4 py-3.5 text-sm">
        <p className="font-semibold text-purple-900">{item.caption}</p>
        <p className="mt-0.5 text-xs text-slate-600">{item.result}</p>
      </div>
    </>
  );
}

function TestimonialCubeCard({
  item,
  direction,
}: {
  item: TransformationItem;
  direction: 'right' | 'left';
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [halfDepth, setHalfDepth] = useState(140);
  const [isHeld, setIsHeld] = useState(false);

  useEffect(() => {
    const release = () => setIsHeld(false);
    window.addEventListener('blur', release);
    return () => window.removeEventListener('blur', release);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateDepth = () => {
      const width = el.getBoundingClientRect().width;
      if (width > 0) {
        setHalfDepth(Math.round((width / 2) * 10) / 10);
      }
    };

    updateDepth();

    const observer = new ResizeObserver(updateDepth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const cubeVars = {
    '--cube-z': `${halfDepth}px`,
    transformStyle: 'preserve-3d',
    animationPlayState: isHeld ? 'paused' : 'running',
  } as CSSProperties;

  return (
    <div
      className="mx-auto w-full max-w-[270px] sm:max-w-none"
      style={{ perspective: '1300px' }}
    >
      <div
        ref={stageRef}
        role="button"
        tabIndex={0}
        aria-pressed={isHeld}
        aria-label={`${item.caption} - ${item.result}. Clique e segure ou mantenha o toque para pausar a leitura; solte para continuar.`}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setIsHeld(true);
        }}
        onPointerUp={() => setIsHeld(false)}
        onPointerCancel={() => setIsHeld(false)}
        onLostPointerCapture={() => setIsHeld(false)}
        onContextMenu={(e) => e.preventDefault()}
        onBlur={() => setIsHeld(false)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsHeld(true);
          }
        }}
        onKeyUp={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsHeld(false);
          }
        }}
        className="relative w-full touch-pan-y cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-700"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none invisible overflow-hidden rounded-2xl border border-purple-200/70 bg-white"
        >
          <TestimonialCardContent item={item} />
        </div>

        <div
          style={cubeVars}
          className={`absolute inset-0 ${
            direction === 'right' ? 'animate-cube-right' : 'animate-cube-left'
          }`}
        >
          {CUBE_FACES.map((deg) => (
            <article
              key={deg}
              aria-hidden={deg !== 0}
              style={{
                backfaceVisibility: 'hidden',
                transform: `rotateY(${deg}deg) translateZ(${halfDepth}px)`,
              }}
              className="absolute inset-0 overflow-hidden rounded-2xl border border-purple-200/80 bg-white shadow-md"
            >
              <TestimonialCardContent item={item} />
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TestimonialsCarousel({ items }: TestimonialsCarouselProps) {
  return (
    <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <TestimonialCubeCard
          key={item.id}
          item={item}
          direction={index % 2 === 0 ? 'right' : 'left'}
        />
      ))}
    </div>
  );
}
