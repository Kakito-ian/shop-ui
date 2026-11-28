import { useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { BRAND, heroProducts, MOTION } from '@/lib/brand';
import './product-story.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const product = heroProducts[0]; // Yirgacheffe — the hero product of the story

// Wavy SVG path for Chapter One: flows from packet (left) to storytelling (right).
// Coordinates in a 1200x600 viewBox.
const STREAM_PATH_1 =
  'M 80 300 C 220 180, 340 420, 480 280 S 760 160, 920 300 S 1100 360, 1140 300';

// Chapter Two stream: reversed — flows from right toward left.
const STREAM_PATH_2 =
  'M 1140 300 C 1000 420, 880 180, 720 320 S 440 440, 280 300 S 100 240, 80 300';

const REVEAL_PARAGRAPHS = [
  'This is the bag.',
  'Highland-grown, hand-picked, and washed at origin.',
  'Roasted in micro-batches the day it ships.',
  'Follow the stream — and discover what makes it special.',
];

const EXPERIENCE_PARAGRAPHS = [
  'The cup arrives bright and floral.',
  'Jasmine on the nose, bergamot on the palate, honey on the finish.',
  'Every sip carries the altitude it was grown at.',
  'This is the AFUSA highland experience.',
];

export function ProductStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const stream1Ref = useRef<SVGPathElement>(null);
  const stream2Ref = useRef<SVGPathElement>(null);
  const stream1Len = useRef(0);
  const stream2Len = useRef(0);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');

      if (stream1Ref.current) stream1Len.current = stream1Ref.current.getTotalLength();
      if (stream2Ref.current) stream2Len.current = stream2Ref.current.getTotalLength();

      const setStroke = (path: SVGPathElement | null, len: number) => {
        if (!path) return;
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      };

      if (!mq.matches) {
        setStroke(stream1Ref.current, stream1Len.current);
        setStroke(stream2Ref.current, stream2Len.current);
      } else {
        gsap.set([stream1Ref.current, stream2Ref.current], { strokeDashoffset: 0 });
      }

      // Chapter One: draw stream 1 as the user scrolls through the first half.
      const trigger1 = ScrollTrigger.create({
        trigger: section.querySelector('.ps-chapter-1'),
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const p = self.progress;
          if (stream1Ref.current && !mq.matches) {
            stream1Ref.current.style.strokeDashoffset = String(
              stream1Len.current * (1 - p),
            );
          }
        },
      });

      // Chapter Two: draw stream 2 (reversed) as the user scrolls through the
      // second half.
      const trigger2 = ScrollTrigger.create({
        trigger: section.querySelector('.ps-chapter-2'),
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const p = self.progress;
          if (stream2Ref.current && !mq.matches) {
            stream2Ref.current.style.strokeDashoffset = String(
              stream2Len.current * (1 - p),
            );
          }
        },
      });

      return () => {
        trigger1.kill();
        trigger2.kill();
      };
    },
    { scope: sectionRef, revertOnUpdate: true },
  );

  return (
    <section id="product-reveal" ref={sectionRef} className="ps-story" aria-label="Our coffee story">
      {/* Chapter One — Product Reveal */}
      <div className="ps-chapter ps-chapter-1">
        <div className="ps-stage">
          {/* Left: product packet */}
          <motion.div
            className="ps-packet"
            initial={{ opacity: 0, y: 80, rotate: -6 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: MOTION.duration + 0.3, ease: MOTION.easeOut as const }}
          >
            <img
              src={BRAND.packet}
              alt={`${BRAND.full} ${product.name} coffee packet`}
              className="ps-packet-img"
            />
            <div className="ps-packet-shadow" aria-hidden="true" />
          </motion.div>

          {/* Center: coffee stream SVG */}
          <div className="ps-stream ps-stream-1" aria-hidden="true">
            <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid meet" className="ps-stream-svg">
              <path
                ref={stream1Ref}
                d={STREAM_PATH_1}
                fill="none"
                stroke="#b87333"
                strokeWidth="14"
                strokeLinecap="round"
                opacity="0.85"
              />
              {/* Coffee droplets along the path for organic feel */}
              <circle cx="480" cy="280" r="10" fill="#0e3d29" opacity="0.6" />
              <circle cx="760" cy="200" r="8" fill="#0e3d29" opacity="0.5" />
              <circle cx="920" cy="300" r="12" fill="#b87333" opacity="0.7" />
            </svg>
          </div>

          {/* Right: storytelling text */}
          <div className="ps-copy ps-copy-right">
            <span className="cc-eyebrow text-amber">Chapter One</span>
            <h2 className="ps-heading">Meet the Coffee</h2>
            <div className="ps-paragraphs">
              {REVEAL_PARAGRAPHS.map((text, i) => (
                <motion.p
                  key={i}
                  className="ps-paragraph"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: i * 0.25, ease: MOTION.easeOut as const }}
                >
                  {text}
                </motion.p>
              ))}
            </div>
            <p className="ps-origin">{product.origin}</p>
            <p className="ps-notes">{product.notes}</p>
          </div>
        </div>
      </div>

      {/* Chapter Two — The Coffee Experience */}
      <div className="ps-chapter ps-chapter-2">
        <div className="ps-stage ps-stage-reversed">
          {/* Left: reversed coffee stream */}
          <div className="ps-stream ps-stream-2" aria-hidden="true">
            <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid meet" className="ps-stream-svg">
              <path
                ref={stream2Ref}
                d={STREAM_PATH_2}
                fill="none"
                stroke="#0e3d29"
                strokeWidth="14"
                strokeLinecap="round"
                opacity="0.85"
              />
              <circle cx="720" cy="320" r="10" fill="#b87333" opacity="0.6" />
              <circle cx="440" cy="380" r="8" fill="#b87333" opacity="0.5" />
              <circle cx="280" cy="300" r="12" fill="#0e3d29" opacity="0.7" />
            </svg>
          </div>

          {/* Right: experience storytelling */}
          <div className="ps-copy ps-copy-right">
            <span className="cc-eyebrow text-forest">Chapter Two</span>
            <h2 className="ps-heading">The Experience</h2>
            <div className="ps-paragraphs">
              {EXPERIENCE_PARAGRAPHS.map((text, i) => (
                <motion.p
                  key={i}
                  className="ps-paragraph"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: i * 0.25, ease: MOTION.easeOut as const }}
                >
                  {text}
                </motion.p>
              ))}
            </div>
            <p className="ps-origin">A cup that tastes like its altitude.</p>
            <a href="#shop" className="ps-cta">Explore the Coffee</a>
          </div>
        </div>
      </div>
    </section>
  );
}
