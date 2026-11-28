import {
  useCallback,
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
import type { ReactNode } from 'react';
import './rotating-flavor-slider.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type FlavorSlide = {
  name: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  color: string;
  /** Full-page background image crossfaded behind the stage. */
  bg?: string;
  /** Decorative cutout rendered as a mirrored pair hanging at the wheel base. */
  overlay?: string;
  /** Circular text printed on the wheel rim (rotates with the wheel). Defaults to `name`. */
  ringText?: string;
  /** Overrides the default "0X / TASTING PROFILE" eyebrow. */
  eyebrow?: string;
  /** Short punchy line rendered after the description. */
  tagline?: string;
  /** Primary action rendered inside the copy panel. */
  cta?: { label: string; href: string };
  /** Corner garnish images: [left, right]. One image is reused, mirrored. */
  decor?: string[];
};

export type SliderControls = {
  goTo: (index: number) => void;
  active: number;
  count: number;
};

type RotatingFlavorSliderProps = {
  slides: FlavorSlide[];
  id?: string;
  turn?: number;
  scrollPerSlide?: number;
  /** Fraction of each slide gap spent holding still before transitioning. 0 = continuous scrub. */
  dwell?: number;
  height?: string;
  className?: string;
  onChange?: (index: number) => void;
  children?: ReactNode;
  renderNav?: (controls: SliderControls) => ReactNode;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

const smootherstep = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

// Circular rim text: arc on the LEFT side of the wheel (SVG coords, y-down),
// radius 106 sits just OUTSIDE the wheel rim (wheel = 100 units inscribed in
// the 200 viewBox). Spans ~130° (> a quarter) from lower-left (~7 o'clock)
// up to upper-left (~10 o'clock); the top stays clear. Ornaments counter-
// rotate per slide in apply() so text enters at 6 o'clock and exits at 12.
const RING_ARC = 'M 63.75 199.6 A 106 106 0 0 1 47 8.2';
const RING_ARC_LEN = 240;

type ScrollMap = {
  position: (progress: number) => number;
  scroll: (index: number) => number;
  snaps: number[];
};

/**
 * Maps scroll progress to slide position. With dwell > 0 each gap between
 * slides splits into a hold segment (animation rests on the current slide)
 * and a move segment (eased transition), plus a trailing hold on the last
 * slide — so scrolling alternates between "settle" and "change" instead of
 * animating on every pixel.
 */
function buildScrollMap(count: number, dwell: number): ScrollMap {
  if (count < 2) return { position: () => 0, scroll: () => 0, snaps: [0] };
  const d = clamp(dwell, 0, 0.85);
  if (d <= 0.001) {
    return {
      position: (p) => p * (count - 1),
      scroll: (i) => i / (count - 1),
      snaps: Array.from({ length: count }, (_, i) => i / (count - 1)),
    };
  }

  type Segment =
    | { kind: 'hold'; slide: number; start: number; len: number }
    | { kind: 'move'; from: number; to: number; start: number; len: number };

  const segments: Segment[] = [];
  const holdMids: number[] = new Array(count).fill(0);
  let cursor = 0;
  for (let k = 0; k < count - 1; k += 1) {
    segments.push({ kind: 'hold', slide: k, start: cursor, len: d });
    holdMids[k] = cursor + d / 2;
    cursor += d;
    segments.push({ kind: 'move', from: k, to: k + 1, start: cursor, len: 1 - d });
    cursor += 1 - d;
  }
  segments.push({ kind: 'hold', slide: count - 1, start: cursor, len: d });
  holdMids[count - 1] = cursor + d / 2;
  cursor += d;
  const total = cursor;

  const position = (p: number) => {
    const s = clamp(p, 0, 1) * total;
    for (const segment of segments) {
      if (s < segment.start + segment.len || segment === segments[segments.length - 1]) {
        if (segment.kind === 'hold') return segment.slide;
        const t = clamp((s - segment.start) / segment.len, 0, 1);
        return segment.from + (segment.to - segment.from) * smootherstep(t);
      }
    }
    return count - 1;
  };

  return {
    position,
    scroll: (i) => clamp(holdMids[clamp(i, 0, count - 1)] / total, 0, 1),
    snaps: holdMids.map((mid) => clamp(mid / total, 0, 1)),
  };
}

export default function RotatingFlavorSlider({
  slides,
  id,
  turn = 42,
  scrollPerSlide = 0.82,
  dwell = 0,
  height = '100svh',
  className = '',
  onChange,
  children,
  renderNav,
}: RotatingFlavorSliderProps) {
  const count = slides.length;
  const [active, setActive] = useState(0);
  const instanceId = useId();
  const scrollMap = useMemo(() => buildScrollMap(count, dwell), [count, dwell]);
  const trackRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const bgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const ornamentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const copyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const decorRefs = useRef<(HTMLImageElement | null)[][]>([]);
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
    const progress = scrollMap.scroll(target);
    window.scrollTo({
      top: trigger.start + (trigger.end - trigger.start) * progress,
      behavior: reducedMotionRef.current ? 'instant' : 'smooth',
    });
  }, [count, scrollMap]);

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
      root.querySelectorAll<HTMLElement>('.rfs-copy-item, .rfs-wheel, .rfs-wheel-ornament, .rfs-garnish, .rfs-decor').forEach((element) => {
        element.style.willChange = isActive ? 'opacity, transform' : '';
      });
    };

    const apply = (progress: number) => {
      const position = scrollMap.position(clamp(progress, 0, 1));
      if (Math.abs(position - lastProgressRef.current) < 0.0001) return;
      lastProgressRef.current = position;

      const base = clamp(Math.floor(position), 0, count - 1);
      root.style.backgroundColor = mixes[base]?.(position - base) ?? slides[0].color;
      root.style.setProperty('--rfs-p', position.toFixed(4));
      if (wheelRef.current) {
        wheelRef.current.style.transform = `rotate(${reducedMotionRef.current ? 0 : position * turn}deg)`;
      }
      // Background photos stay upright — only the crossfade is scroll-driven.

      for (let index = 0; index < count; index += 1) {
        const distance = position - index;
        const bgImage = bgRefs.current[index];
        if (bgImage) bgImage.style.opacity = String(Math.max(0, 1 - Math.abs(distance)));
        const ornament = ornamentRefs.current[index];
        if (ornament) {
          ornament.style.opacity = String(Math.max(0, 1 - Math.abs(distance) * 1.2));
          // Counter-rotate relative to this slide's index: at rest each
          // ornament sits at 0°, the outgoing one swings up toward 12
          // o'clock, and the incoming one swings up from 6 o'clock.
          ornament.style.transform = reducedMotionRef.current ? 'none' : `rotate(${distance * turn}deg)`;
        }
        const image = imageRefs.current[index];
        if (image) {
          image.style.opacity = String(Math.max(0, 1 - Math.abs(distance)));
          image.style.transform = reducedMotionRef.current
            ? 'none'
            : `translateX(${(index - position) * 100}%)`;
        }

        const copy = copyRefs.current[index];
        if (copy) {
          copy.style.opacity = String(Math.max(0, 1 - Math.abs(distance) * 1.6));
          copy.style.transform = reducedMotionRef.current ? 'none' : `translateX(${distance * -56}px)`;
          copy.style.visibility = Math.abs(distance) < 0.7 ? 'visible' : 'hidden';
        }

        const [decorLeft, decorRight] = decorRefs.current[index] ?? [];
        const travel = clamp(distance, -1, 1);
        const amount = Math.abs(travel);
        if (decorLeft) {
          decorLeft.style.opacity = String(1 - amount);
          decorLeft.style.transform = reducedMotionRef.current
            ? 'none'
            : `translate(calc(var(--u) * ${-5 * amount}), calc(var(--u) * ${-5 * amount})) rotate(${-28 * travel}deg) scale(${1 - 0.2 * amount})`;
        }
        if (decorRight) {
          decorRight.style.opacity = String(1 - amount);
          const flip = decorRight.dataset.flip === 'true' ? 'scaleX(-1) ' : '';
          decorRight.style.transform = reducedMotionRef.current
            ? flip.trim() || 'none'
            : `${flip}translate(calc(var(--u) * ${5 * amount}), calc(var(--u) * ${-5 * amount})) rotate(${28 * travel}deg) scale(${1 - 0.2 * amount})`;
        }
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
        : { snapTo: scrollMap.snaps, duration: { min: 0.2, max: 0.5 }, delay: 0.06, ease: 'power2.inOut' },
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
  }, { scope: trackRef, dependencies: [count, slides, turn, scrollMap], revertOnUpdate: true });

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
  const railPos = count > 1 ? active / (count - 1) : 0;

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
          {slides.some((slide) => slide.bg) && (
            <div className="rfs-bg" aria-hidden="true">
              {slides.map((slide, index) =>
                slide.bg ? (
                  <img
                    key={slide.name}
                    ref={(element) => { bgRefs.current[index] = element; }}
                    className="rfs-bg-photo"
                    src={slide.bg}
                    alt=""
                    draggable={false}
                    loading={index <= 1 ? 'eager' : 'lazy'}
                    style={{ opacity: index === 0 ? 1 : 0 }}
                  />
                ) : null,
              )}
            </div>
          )}
          {/* PARTIAL REMOVAL — corner garnish squares (beans/croissant) are disabled
              for the split hero layout; they collided with the rail and copy
              columns. To restore: uncomment the decor map below and keep the
              `decor` arrays on the slides. The apply() decor logic still runs
              harmlessly with empty refs. */}
          {/*
          {slides.map((slide, index) => {
            const decor = slide.decor ?? [];
            if (!decor.length) return null;
            const setDecor = (slot: 0 | 1) => (element: HTMLImageElement | null) => {
              (decorRefs.current[index] ??= [])[slot] = element;
            };
            return (
              <span key={`decor-${slide.name}`} className="rfs-decor-slot" aria-hidden="true">
                <img
                  ref={setDecor(0)}
                  className="rfs-decor rfs-decor-left"
                  src={decor[0]}
                  alt=""
                  width={240}
                  height={240}
                  draggable={false}
                  loading="lazy"
                  style={{ opacity: index === 0 ? 1 : 0 }}
                />
                <img
                  ref={setDecor(1)}
                  className="rfs-decor rfs-decor-right"
                  data-flip={decor.length < 2 ? 'true' : undefined}
                  src={decor[decor.length - 1]}
                  alt=""
                  width={240}
                  height={240}
                  draggable={false}
                  loading="lazy"
                  style={{ opacity: index === 0 ? 1 : 0 }}
                />
              </span>
            );
          })}
          */}
          <div className="rfs-rail" role="group" aria-label="Choose a tasting profile">
            <span className="rfs-rail-line" aria-hidden="true" />
            <span
              className="rfs-rail-marker"
              style={{ ['--rail-pos' as string]: railPos }}
              aria-hidden="true"
            />
            {slides.map((slide, index) => (
              <button
                key={slide.name}
                type="button"
                className={`rfs-rail-item${index === active ? ' is-active' : ''}`}
                onClick={() => goTo(index)}
                aria-label={`Go to ${slide.name}`}
                aria-current={index === active ? 'step' : undefined}
                data-testid={`button-flavor-rail-${index}`}
              >
                <span className="rfs-rail-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="rfs-rail-name">{slide.name}</span>
              </button>
            ))}
          </div>

          <div className="rfs-copy">
            {slides.map((slide, index) => (
              <div
                key={slide.name}
                ref={(element) => { copyRefs.current[index] = element; }}
                className="rfs-copy-item"
                aria-hidden={index !== active}
              >
                <span className="rfs-eyebrow">{slide.eyebrow ?? `${String(index + 1).padStart(2, '0')} / TASTING PROFILE`}</span>
                <h2 className="rfs-title">{slide.title}</h2>
                <p className="rfs-description">{slide.description}</p>
                {slide.tagline && <p className="rfs-tagline">{slide.tagline}</p>}
                {slide.cta && (
                  <a className="rfs-cta" href={slide.cta.href} data-testid={`link-hero-cta-${index}`}>
                    {slide.cta.label}
                  </a>
                )}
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
            {/* Wheel ornament: circular rim text + hanging leaf pairs. The
                clip wrapper is static (does not rotate) and masks a wedge
                around 12 o'clock, so rim text exits at the top while the
                next slide's text enters from 6 o'clock. */}
            <div className="rfs-wheel-clip" aria-hidden="true">
            {slides.map((slide, index) => {
              const ringId = `${instanceId}-ring-${index}`;
              const ringText = `${(slide.ringText ?? slide.name).toUpperCase()} • ${(slide.ringText ?? slide.name).toUpperCase()} • `;
              return (
                <div
                  key={`ornament-${slide.name}`}
                  ref={(element) => { ornamentRefs.current[index] = element; }}
                  className="rfs-wheel-ornament"
                  style={{ opacity: index === 0 ? 1 : 0 }}
                >
                  <svg className="rfs-ring-text" viewBox="0 0 200 200">
                    <defs>
                      <path id={ringId} d={RING_ARC} fill="none" />
                    </defs>
                    <text className="rfs-ring-text-path">
                      <textPath href={`#${ringId}`} startOffset="0" textLength={RING_ARC_LEN} lengthAdjust="spacingAndGlyphs">
                        {ringText}
                      </textPath>
                    </text>
                  </svg>
                  {slide.overlay && (
                    <>
                      <img className="rfs-leaf rfs-leaf-a" src={slide.overlay} alt="" draggable={false} />
                      <img className="rfs-leaf rfs-leaf-b" src={slide.overlay} alt="" draggable={false} />
                      <img className="rfs-leaf rfs-leaf-c" src={slide.overlay} alt="" draggable={false} />
                      <img className="rfs-leaf rfs-leaf-d" src={slide.overlay} alt="" draggable={false} />
                    </>
                  )}
                </div>
              );
            })}
            </div>
          </div>

          {children}
          {renderNav ? renderNav({ goTo, active, count }) : (
            <>
              <button type="button" className="rfs-nav rfs-nav-prev" aria-label="Previous tasting profile" onClick={() => goTo(active - 1)} data-testid="button-flavor-previous">
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
              <button type="button" className="rfs-nav rfs-nav-next" aria-label="Next tasting profile" onClick={() => goTo(active + 1)} data-testid="button-flavor-next">
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </>
          )}
          <span className="rfs-sr" aria-live="polite" aria-atomic="true">
            {active + 1} of {count}: {current.title}
          </span>
        </div>
      </section>
    </div>
  );
}
