import { useEffect, useMemo, useState } from 'react';
import { cn } from '../../lib/utils';
import type { HeroProps } from '@packages/general-components/src/components/types.ts';
import { useReducedMotion } from 'framer-motion';
import DOMPurify from 'dompurify';
import { Image } from '@unpic/react/base';
import { transform } from 'unpic/providers/netlify';
import { PortfolioImage } from '../atoms/portfolio-image';

type Segment =
  | { kind: 'text'; text: string; accent: boolean }
  | { kind: 'break' };

type Stage = 'idle' | 'name' | 'namePause' | 'heading' | 'caption' | 'done';

const STAGE_ORDER: Stage[] = [
  'idle',
  'name',
  'namePause',
  'heading',
  'caption',
  'done',
];

const TYPE_SPEED_MS = 45;
const NAME_PAUSE_MS = 800;

function phaseFor(stage: Stage, target: Stage) {
  const stageIndex = STAGE_ORDER.indexOf(stage);
  const targetIndex = STAGE_ORDER.indexOf(target);
  if (stageIndex < targetIndex) return 'pending';
  if (stageIndex === targetIndex) return 'active';
  return 'complete';
}

// Copy uses a tiny fixed markup vocabulary (`<br />`, `<accent>...</accent>`).
// Accent content is matched with `[^<]*` rather than `[\s\S]*?` — a lazy
// any-char group here scans to end-of-string on every unclosed `<accent>`
// tag, which is O(n) per occurrence and O(n^2) overall on adversarial input
// (CodeQL: polynomial regex). `[^<]*` stops at the next tag boundary, so
// each attempt is bounded and the whole scan stays linear.
const MARKUP_PATTERN = /<br\s*\/?>|<accent>([^<]*)<\/accent>/gi;

function parseMarkup(raw: string): Segment[] {
  const segments: Segment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = MARKUP_PATTERN.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        kind: 'text',
        text: raw.slice(lastIndex, match.index),
        accent: false,
      });
    }
    if (/^<br/i.test(match[0])) {
      segments.push({ kind: 'break' });
    } else {
      segments.push({ kind: 'text', text: match[1], accent: true });
    }
    lastIndex = MARKUP_PATTERN.lastIndex;
  }
  if (lastIndex < raw.length) {
    segments.push({ kind: 'text', text: raw.slice(lastIndex), accent: false });
  }
  return segments;
}

function segmentLength(segment: Segment) {
  return segment.kind === 'break' ? 1 : segment.text.length;
}

function sliceSegments(segments: Segment[], count: number): Segment[] {
  let remaining = count;
  const result: Segment[] = [];
  for (const segment of segments) {
    if (remaining <= 0) break;
    if (segment.kind === 'break') {
      result.push(segment);
      remaining -= 1;
      continue;
    }
    if (segment.text.length <= remaining) {
      result.push(segment);
      remaining -= segment.text.length;
    } else {
      result.push({
        kind: 'text',
        text: segment.text.slice(0, remaining),
        accent: segment.accent,
      });
      remaining = 0;
    }
  }
  return result;
}

function renderSegments(segments: Segment[]) {
  return segments.map((segment, index) => {
    if (segment.kind === 'break') return <br key={`break-${index}`} />;
    if (segment.accent) {
      return (
        <span
          key={`accent-${index}`}
          className="text-accent font-art [-webkit-text-stroke:0]"
        >
          {segment.text}
        </span>
      );
    }
    return segment.text;
  });
}

function useTypewriter(segments: Segment[], active: boolean) {
  const total = useMemo(
    () => segments.reduce((sum, segment) => sum + segmentLength(segment), 0),
    [segments],
  );
  const [count, setCount] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!active) return;
    if (total === 0) {
      setFinished(true);
      return;
    }
    setCount(0);
    setFinished(false);
    const id = setInterval(() => {
      setCount((current) => {
        const next = current + 1;
        if (next >= total) {
          clearInterval(id);
          setFinished(true);
          return total;
        }
        return next;
      });
    }, TYPE_SPEED_MS);
    return () => clearInterval(id);
  }, [active, total]);

  return { visible: sliceSegments(segments, count), finished };
}

function Hero({
  image,
  topText,
  bottomText,
  caption,
  heading,
  hiddenH1,
  className,
  nameStatement,
  startAnimation = true,
  ...props
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<Stage>(() => {
    if (prefersReducedMotion) return 'done';
    return startAnimation ? 'name' : 'idle';
  });

  useEffect(() => {
    if (startAnimation) {
      setStage((current) => (current === 'idle' ? 'name' : current));
    }
  }, [startAnimation]);

  const nameSegments = useMemo(
    () => parseMarkup(nameStatement),
    [nameStatement],
  );
  const headingSegments = useMemo(() => parseMarkup(heading), [heading]);
  const captionSegments = useMemo(() => parseMarkup(caption), [caption]);

  const nameTyper = useTypewriter(nameSegments, stage === 'name');
  const headingTyper = useTypewriter(headingSegments, stage === 'heading');
  const captionTyper = useTypewriter(captionSegments, stage === 'caption');

  useEffect(() => {
    if (stage === 'name' && nameTyper.finished) setStage('namePause');
  }, [stage, nameTyper.finished]);

  useEffect(() => {
    if (stage !== 'namePause') return;
    const id = setTimeout(() => setStage('heading'), NAME_PAUSE_MS);
    return () => clearTimeout(id);
  }, [stage]);

  useEffect(() => {
    if (stage === 'heading' && headingTyper.finished) setStage('caption');
  }, [stage, headingTyper.finished]);

  useEffect(() => {
    if (stage === 'caption' && captionTyper.finished) setStage('done');
  }, [stage, captionTyper.finished]);

  const namePhase = phaseFor(stage, 'name');
  const headingPhase = phaseFor(stage, 'heading');
  const captionPhase = phaseFor(stage, 'caption');

  function contentFor(
    phase: 'pending' | 'active' | 'complete',
    segments: Segment[],
    typed: Segment[],
  ) {
    return renderSegments(phase === 'active' ? typed : segments);
  }

  return (
    <div
      data-component="hero"
      className={cn('relative h-dvh w-dvw overflow-hidden bg-black', className)}
      {...props}
    >
      <h1 className="sr-only">{hiddenH1}</h1>
      <div className="absolute inset-0 w-full h-full">
        <PortfolioImage
          image={image}
          cn="w-full h-full"
          imageClasses="block w-full h-full object-cover object-center"
        />
      </div>

      <div className="absolute inset-x-0 -top-12 md:-top-20.5 px-6 py-10 text-center">
        <p className="text-[clamp(2.5rem,10vw,8rem)] leading-none font-bold font-heading tracking-tight text-white uppercase mix-blend-difference">
          {topText}
        </p>
      </div>

      <div className="hidden md:grid content-center mx-auto max-w-7xl w-full h-full">
        {/* Desktop verion */}
        <div className="   p-4 text-center h-fit w-125">
          <p className="text-6xl font-bold font-heading leading-none tracking-tight text-white uppercase mix-blend-difference ">
            <span
              className={cn(
                namePhase === 'pending' && 'invisible',
                '[-webkit-text-stroke:1.5px_black]',
              )}
            >
              {contentFor(namePhase, nameSegments, nameTyper.visible)}
            </span>
            &nbsp;
            <span
              className={cn(
                'text-accent',
                (stage === 'namePause' || stage === 'done') &&
                  'motion-safe:animate-cursor-blink',
              )}
            >
              |
            </span>
          </p>
        </div>
        {/* [-webkit-text-stroke:1.5px_black] */}

        <div className="  p-4 text-center h-fit w-125">
          <p
            className={cn(
              'text-4xl font-bold tracking-tight text-white mix-blend-difference [-webkit-text-stroke:1.5px_black]',
              headingPhase === 'pending' && 'invisible',
            )}
          >
            {contentFor(headingPhase, headingSegments, headingTyper.visible)}
          </p>
          <p
            className={cn(
              'text-lg leading-none tracking-tight text-accent capitalize mix-blend-difference',
              captionPhase === 'pending' && 'invisible',
            )}
          >
            {contentFor(captionPhase, captionSegments, captionTyper.visible)}
          </p>
        </div>
      </div>

      {/* Mobile Version */}
      <div className="absolute bottom-10 md:hidden text-white text-small  p-4 text-center h-fit w-fit block">
        <p
          className="text-shadow-[1px_1px_3px_#000000] [box-shadow:inset_0_33px_3px_rgba(0,0,0,0.5)]"
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(nameStatement),
          }}
        />
        <p
          className="text-shadow-[1px_1px_3px_#000000] [box-shadow:inset_0_33px_3px_rgba(0,0,0,0.5)]"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(heading) }}
        />
        <p
          className="text-shadow-[1px_1px_3px_#000000] [box-shadow:inset_0_33px_3px_rgba(0,0,0,0.5)] text-[12px]"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(caption) }}
        />
      </div>

      <div className="absolute inset-x-0 -bottom-12 px-6 py-10 text-center">
        <p className="text-[clamp(2.5rem,10vw,8rem)] leading-none font-bold font-heading tracking-tight text-white uppercase mix-blend-difference">
          {bottomText}
        </p>
      </div>
    </div>
  );
}

export { Hero };
