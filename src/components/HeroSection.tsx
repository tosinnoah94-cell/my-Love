import {useEffect, useMemo, useState} from 'react';
import {ArrowDownRight} from 'lucide-react';
import {KeepsakeData} from '../types/keepsake';
import {formatReadableDate} from '../data/defaultKeepsake';
import {ArchivalImage} from './ArchivalImage';

interface HeroSectionProps {
  data: KeepsakeData;
  onReadLetter: () => void;
  onJumpToReasons: () => void;
}

interface ElapsedTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isFuture: boolean;
}

function calculateElapsed(isoDate: string, nowMs: number): ElapsedTime {
  const parts = isoDate.split('-').map(Number);
  const start =
    parts.length === 3 && !parts.some(Number.isNaN)
      ? new Date(parts[0], parts[1] - 1, parts[2], 0, 0, 0)
      : new Date(nowMs);
  const diffMs = nowMs - start.getTime();
  const isFuture = diffMs < 0;
  const absSeconds = Math.floor(Math.abs(diffMs) / 1000);
  const days = Math.floor(absSeconds / 86400);
  const hours = Math.floor((absSeconds % 86400) / 3600);
  const minutes = Math.floor((absSeconds % 3600) / 60);
  const seconds = absSeconds % 60;
  return {days, hours, minutes, seconds, isFuture};
}

export function HeroSection({data, onReadLetter, onJumpToReasons}: HeroSectionProps) {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const elapsed = useMemo(
    () => calculateElapsed(data.startedDate, now.getTime()),
    [data.startedDate, now]
  );

  const readableStart = useMemo(() => formatReadableDate(data.startedDate), [data.startedDate]);
  const liveDateLabel = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const liveTimeLabel = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  });
  const pad = (n: number) => String(n).padStart(2, '0');
  const dayCountDisplay = elapsed.isFuture ? elapsed.days : elapsed.days + 1;

  return (
    <section id="top" className="mx-auto max-w-[1200px] px-6 pt-10 pb-16 lg:px-8 lg:pt-14 lg:pb-24">
      {/* Split-Screen Editorial Hero */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        {/* Left Column: Typographic Hierarchy */}
        <div className="flex flex-col justify-between lg:col-span-6 lg:py-4">
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-[#665B57]">
              <span>A keepsake for {data.herName}</span>
              <span aria-hidden="true">·</span>
              <span>From {data.myName}</span>
              <span aria-hidden="true">·</span>
              <span>{liveDateLabel}</span>
            </div>

            <h1 className="font-serif text-[clamp(2.4rem,4.2vw,3.9rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#1E1918]">
              {data.heroHeadline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#665B57]">
              {data.heroLead}
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onReadLetter}
              className="min-h-[44px] rounded-md bg-[#8C2336] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#701A2A]"
            >
              Open Your Letter
            </button>

            <button
              type="button"
              onClick={onJumpToReasons}
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#1E1918] whitespace-nowrap shrink-0 transition-colors hover:text-[#8C2336]"
            >
              <span className="border-b border-[#1E1918]/30 pb-0.5 transition-colors group-hover:border-[#8C2336]">
                Things I Like About You
              </span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Right Column: Matching-Height Focal Photograph */}
        <div className="flex flex-col lg:col-span-6">
          <figure className="flex h-full flex-col">
            <div className="relative flex-1 overflow-hidden rounded-xl border border-[#E4DDD4] bg-[#F2EFEA] aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
              <ArchivalImage
                src={data.heroPhotoUrl}
                alt={`Romantic golden hour photograph for ${data.herName}`}
                fallbackTitle={`For ${data.herName}`}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 font-serif text-sm italic text-[#665B57]">
              <span>{data.heroPhotoCaption}</span>
              <span className="shrink-0 font-sans text-xs not-italic text-[#8C807B]">Plate I</span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Full-Width Milestone Strip Below the Split */}
      <div className="mt-12 grid grid-cols-2 gap-6 border-y border-[#E4DDD4] py-7 lg:mt-16 lg:grid-cols-4 lg:gap-8">
        <div>
          <p className="text-xs font-medium text-[#8C807B]">Today’s Date & Time</p>
          <p className="mt-1.5 font-serif text-2xl font-medium text-[#1E1918] tabular-nums lg:text-3xl">
            {liveTimeLabel}
          </p>
          <p className="mt-1 text-xs text-[#665B57]">{liveDateLabel}</p>
        </div>

        <div className="border-l border-[#E4DDD4] pl-6">
          <p className="text-xs font-medium text-[#8C807B]">
            {elapsed.isFuture ? 'Days Until Our Date' : 'Day of Our Story'}
          </p>
          <p className="mt-1.5 font-serif text-3xl font-medium text-[#8C2336] tabular-nums lg:text-4xl">
            {elapsed.isFuture ? `${dayCountDisplay}` : `Day ${dayCountDisplay.toLocaleString()}`}
          </p>
          <p className="mt-1 text-xs text-[#665B57] tabular-nums">
            Since {readableStart} · {pad(elapsed.hours)}:{pad(elapsed.minutes)}:{pad(elapsed.seconds)}
          </p>
        </div>

        <div className="lg:border-l lg:border-[#E4DDD4] lg:pl-6">
          <p className="text-xs font-medium text-[#8C807B]">Where It Began</p>
          <p className="mt-1.5 font-serif text-xl font-medium leading-snug text-[#1E1918] lg:text-2xl">
            {data.firstMetPlace}
          </p>
          <p className="mt-1 text-xs text-[#665B57]">Chapter 01 of us</p>
        </div>

        <div className="border-l border-[#E4DDD4] pl-6">
          <p className="text-xs font-medium text-[#8C807B]">Keepsake Archive</p>
          <p className="mt-1.5 font-serif text-3xl font-medium text-[#1E1918] tabular-nums lg:text-4xl">
            {data.memories.length} · {data.reasons.length}
          </p>
          <p className="mt-1 text-xs text-[#665B57]">Photographs & reasons saved</p>
        </div>
      </div>
    </section>
  );
}
