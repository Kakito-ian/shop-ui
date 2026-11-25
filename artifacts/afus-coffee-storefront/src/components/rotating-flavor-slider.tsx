import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import './rotating-flavor-slider.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type FlavorSlide = {
  name: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  color: string;
  origin: string;
  badge: string;
};

type RotatingFlavorSliderProps = {
  slides: FlavorSlide[];
  id?: string;
  turn?: number;
  scrollPerSlide?: number;
  height?: string;
  className?: string;
  onChange?: (index: number) => void;
};

const TEXT_RADIUS = 92;
const LINE_RADIUS = 87;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function ringAngles(count: number) {
  if (count < 2) return count === 1 ? [0] : [];
  const step = Math.min(33, 140 / (count - 1));
  return Array.from({ length: count }, (_, index) => (index - (count - 1) / 2) * step);
}

function scrollFor(index: number, count: number, start: number, end: number) {
  return count > 1 ? start + ((end - start) * index) / (count - 1) : start;
}

function ringOffset(angle: number) {
  return ((((angle + 90) % 360) + 360) % 360) / 3.6;
}

export default function RotatingFlavorSlider({
  slides,
  id,
  turn = 42,
  scrollPerSlide = 0.82,
  height = '100svh',
  className = '',
  onChange,
}: RotatingFlavorSliderProps) {
  const count = slides.length;
  const [active, setActive] = useState(0);
  const instanceId = useId().replace(/:/g, '');
  const angles = useMemo(() => ringAngles(count), [count]);
  const trackRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<SVGGElement>(null);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const copyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nameRefs = useRef<(SVGTextElement | null)[]>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const reducedMotionRef = useRef(false);
  const activeRef = useRef(0);
  const lastProgressRef = useRef(-1);
  const callbackRef = useRef(onChange);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  callbackRef.current = onChange;

  const goTo = useCallback((requestedIndex: number) => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const target = clamp(requestedIndex, 0, count - 1);
    window.scrollTo({
      top: scrollFor(target, count, trigger.start, trigger.end),
      behavior: reducedMotionRef.current ? 'instant' : 'smooth',
    });
  }, [count]);

  useGSAP(() => {
    const track = trackRef.current;
    const root = rootRef.current;
    if (!track || !root || count === 0) return;

    const mixes = slides.map((slide, index) =>
      gsap.utils.interpolate(slide.color, slides[Math.min(index + 1, count - 1)].color),
    );
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mediaQuery.matches;
    lastProgressRef.current = -1;

    const setLayersActive = (isActive: boolean) => {
      root.querySelectorAll<HTMLElement>('.rfs-copy-item, .rfs-wheel, .rfs-garnish').forEach((element) => {
        element.style.willChange = isActive ? 'opacity, transform' : '';
      });
    };

    const apply = (progress: number) => {
      const position = clamp(progress, 0, 1) * Math.max(0, count - 1);
      if (Math.abs(position - lastProgressRef.current) < 0.0001) return;
      lastProgressRef.current = position;

      const base = clamp(Math.floor(position), 0, count - 1);
      root.style.backgroundColor = mixes[base]?.(position - base) ?? slides[0].color;
      if (wheelRef.current) {
        wheelRef.current.style.transform = `rotate(${reducedMotionRef.current ? 0 : position * turn}deg)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `rotate(${angles[Math.round(position)] ?? 0}deg)`;
      }

      for (let index = 0; index < count; index += 1) {
        const distance = position - index;
        const proximity = Math.max(0, 1 - Math.abs(distance));
        const image = imageRefs.current[index];
        if (image) image.style.opacity = String(index === base ? 1 : index === base + 1 ? position - base : 0);

        const copy = copyRefs.current[index];
        if (copy) {
          copy.style.opacity = String(Math.max(0, 1 - Math.abs(distance) * 1.6));
          copy.style.transform = reducedMotionRef.current ? 'none' : `translateY(${distance * -12}px)`;
          copy.style.visibility = Math.abs(distance) < 0.7 ? 'visible' : 'hidden';
        }

        const name = nameRefs.current[index];
        if (name) name.style.opacity = String(0.62 + 0.38 * proximity);
      }

      const nextActive = Math.round(position);
      if (nextActive !== activeRef.current) {
        activeRef.current = nextActive;
        setActive(nextActive);
        callbackRef.current?.(nextActive);
      }
    };

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top top',
      end: 'bottom bottom',
      snap: reducedMotionRef.current || count < 2
        ? undefined
        : { snapTo: 1 / (count - 1), duration: { min: 0.2, max: 0.5 }, delay: 0.06, ease: 'power2.inOut' },
      onEnter: () => setLayersActive(true),
      onEnterBack: () => setLayersActive(true),
      onLeave: () => setLayersActive(false),
      onLeaveBack: () => setLayersActive(false),
      onUpdate: (self) => apply(self.progress),
      onRefresh: (self) => apply(self.progress),
    });
    triggerRef.current = trigger;
    apply(trigger.progress);

    const onMotionChange = () => {
      reducedMotionRef.current = mediaQuery.matches;
      apply(trigger.progress);
    };
    mediaQuery.addEventListener('change', onMotionChange);

    return () => {
      mediaQuery.removeEventListener('change', onMotionChange);
      setLayersActive(false);
      trigger.kill();
      triggerRef.current = null;
    };
  }, { scope: trackRef, dependencies: [count, slides, angles, turn], revertOnUpdate: true });

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') goTo(active + 1);
    else if (event.key === 'ArrowLeft') goTo(active - 1);
    else if (event.key === 'Home') goTo(0);
    else if (event.key === 'End') goTo(count - 1);
    else return;
    event.preventDefault();
  };

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') pointerStartRef.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start || event.pointerType !== 'touch') return;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) > 55 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
      goTo(active + (deltaX < 0 ? 1 : -1));
    }
  };

  if (!count) return null;
  const current = slides[active];
  const circlePath = `M ${-TEXT_RADIUS} 0 A ${TEXT_RADIUS} ${TEXT_RADIUS} 0 1 1 ${TEXT_RADIUS} 0 A ${TEXT_RADIUS} ${TEXT_RADIUS} 0 1 1 ${-TEXT_RADIUS} 0`;

  return (
    <div
      ref={trackRef}
      id={id}
      className={`rfs-track ${className}`.trim()}
      style={{ height: `calc(${height} * ${1 + (count - 1) * scrollPerSlide})` }}
      data-testid="section-flavor-slider"
    >
      <section
        ref={rootRef}
        className="rfs-root"
        style={{ height, backgroundColor: slides[0].color }}
        aria-roledescription="carousel"
        aria-label="Roast and origin tasting profiles"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { pointerStartRef.current = null; }}
      >
        <div className="rfs-shade" aria-hidden="true" />
        <div className="rfs-stage">
          <div className="rfs-origin">
            <span>{current.origin}</span>
            <strong>{current.badge}</strong>
          </div>

          <div className="rfs-copy">
            {slides.map((slide, index) => (
              <div
                key={slide.name}
                ref={(element) => { copyRefs.current[index] = element; }}
                className="rfs-copy-item"
                aria-hidden={index !== active}
              >
                <span className="rfs-eyebrow">{String(index + 1).padStart(2, '0')} / TASTING PROFILE</span>
                <h2 className="rfs-title">{slide.title}</h2>
                <p className="rfs-description">{slide.description}</p>
              </div>
            ))}
          </div>

          <div className="rfs-wheel-position">
            <div ref={wheelRef} className="rfs-wheel">
              {slides.map((slide, index) => (
                <img
                  key={slide.name}
                  ref={(element) => { imageRefs.current[index] = element; }}
                  className="rfs-photo"
                  src={slide.image}
                  alt={index === active ? slide.alt : ''}
                  width={720}
                  height={720}
                  loading={index <= 1 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  draggable={false}
                  aria-hidden={index !== active}
                  style={{ opacity: index === 0 ? 1 : 0 }}
                />
              ))}
            </div>
            <svg className="rfs-ring" viewBox="-100 -100 200 200" role="group" aria-label="Choose a tasting profile">
              <defs><path id={`${instanceId}-ring`} d={circlePath} /></defs>
              <circle r={LINE_RADIUS} fill="none" stroke="currentColor" strokeOpacity=".34" strokeWidth=".35" aria-hidden="true" />
              <g ref={dotRef} className="rfs-dot" aria-hidden="true"><circle cy={-LINE_RADIUS} r="1.25" fill="currentColor" /></g>
              {slides.map((slide, index) => (
                <text
                  key={slide.name}
                  ref={(element) => { nameRefs.current[index] = element; }}
                  className={`rfs-ring-label ${index === active ? 'is-active' : ''}`}
                  textAnchor="middle"
                  role="button"
                  tabIndex={0}
                  aria-label={`Show ${slide.title}`}
                  aria-pressed={index === active}
                  onClick={() => goTo(index)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      event.stopPropagation();
                      goTo(index);
                    }
                  }}
                  data-testid={`button-flavor-ring-${slide.name.toLowerCase().replaceAll(' ', '-')}`}
                >
                  <textPath href={`#${instanceId}-ring`} startOffset={`${ringOffset(angles[index] ?? 0)}%`}>
                    {slide.name.toUpperCase()}
                  </textPath>
                </text>
              ))}
            </svg>
          </div>

          <button type="button" className="rfs-nav rfs-nav-prev" aria-label="Previous tasting profile" onClick={() => goTo(active - 1)} data-testid="button-flavor-previous">
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" className="rfs-nav rfs-nav-next" aria-label="Next tasting profile" onClick={() => goTo(active + 1)} data-testid="button-flavor-next">
            <ArrowRight size={18} aria-hidden="true" />
          </button>
          <span className="rfs-sr" aria-live="polite" aria-atomic="true">
            {active + 1} of {count}: {current.title}
          </span>
        </div>
      </section>
    </div>
  );
}
