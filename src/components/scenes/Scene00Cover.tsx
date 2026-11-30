import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  HamamcanTek,
  KagitKardes,
  KibritReis,
  OsGarson,
  PusherB,
  PusherC,
  TutunAbi,
} from '../characters';
import type { SlideData } from '../../data/slides';
import { TheaterStageBackdrop } from './StageEnvironments';

const CAST_LINEUP = [
  {
    id: 'tutun-abi',
    name: 'Tütün Abi',
    role: 'Tütün İçicisi',
    render: () => (
      <TutunAbi className="h-[246px] w-auto" idleDelay={0.0} lookAt="right" mood="idle" />
    ),
  },
  {
    id: 'kagit-kardes',
    name: 'Kağıt Kardeş',
    role: 'Kağıt İçicisi',
    render: () => (
      <KagitKardes className="h-[240px] w-auto" idleDelay={0.35} lookAt="right" mood="alert" />
    ),
  },
  {
    id: 'kibrit-reis',
    name: 'Kibrit Reis',
    role: 'Kibrit İçicisi',
    render: () => (
      <KibritReis className="h-[238px] w-auto" idleDelay={0.7} lookAt="right" mood="idle" />
    ),
  },
  {
    id: 'os-garson',
    name: 'OS Garson',
    role: 'Agent A / B / C',
    render: () => (
      <OsGarson
        className="h-[262px] w-auto"
        idleDelay={0.2}
        lookAt="center"
        mood="alert"
        gesture="serve"
      />
    ),
  },
  {
    id: 'hamamcan-tek',
    name: 'Hamamcan Tek (Pusher A)',
    role: 'Tütün Gözcüsü',
    render: () => (
      <HamamcanTek
        className="h-[276px] w-auto"
        idleDelay={0.5}
        lookAt="left"
        mood="excited"
        gesture="point"
      />
    ),
  },
  {
    id: 'pusher-b',
    name: 'Pusher B',
    role: 'Kağıt Gözcüsü',
    render: () => (
      <PusherB className="h-[276px] w-auto" idleDelay={0.85} lookAt="left" mood="idle" />
    ),
  },
  {
    id: 'pusher-c',
    name: 'Pusher C',
    role: 'Kibrit Gözcüsü',
    render: () => (
      <PusherC className="h-[276px] w-auto" idleDelay={1.15} lookAt="left" mood="idle" />
    ),
  },
];

/**
 * Slayt 0 — Sinematik Tiyatro Kapağı & 7 Hamam Böcekli Büyük Kadro Sahnesi
 */
export function Scene00Cover({
  slide,
  replayKey = 0,
}: {
  slide: SlideData;
  replayKey?: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const ctxRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    ctxRef.current = gsap.context(() => {}, containerRef);
    return () => ctxRef.current?.revert();
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !ctxRef.current) return;

    ctxRef.current.add(() => {
      const hero = el.querySelectorAll('[data-cover-hero]');
      const cards = el.querySelectorAll('[data-cast-card]');
      gsap.killTweensOf([hero, cards]);

      gsap.fromTo(
        hero,
        { opacity: 0, y: 22, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: 'power3.out', overwrite: 'auto' },
      );
      gsap.fromTo(
        cards,
        { opacity: 0, y: 34, scale: 0.9, scaleY: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          scaleY: 1,
          duration: 0.58,
          stagger: 0.06,
          delay: 0.12,
          ease: 'back.out(1.6)',
          overwrite: 'auto',
        },
      );
    });
  }, [replayKey]);

  return (
    <div
      ref={containerRef}
      className="relative flex flex-1 h-full w-full flex-col items-center justify-between bg-paper-bg text-paper-ink px-10 pt-8 pb-14 overflow-hidden"
    >
      <TheaterStageBackdrop variant="cover" />

      <div
        data-cover-hero
        className="relative z-10 flex max-w-5xl flex-col items-center text-center"
      >
        <span className="mb-2.5 rounded-full border border-amber-500/40 bg-amber-100/80 px-4 py-1 font-ledger text-[15px] font-bold tracking-wider uppercase text-amber-950 shadow-sm">
          {slide.eyebrow}
        </span>
        <h1 className="text-[66px] font-extrabold leading-[1.04] tracking-tight text-paper-ink">
          {slide.title}
        </h1>

        {slide.subtitle ? (
          <p className="mt-3 text-[28px] font-semibold text-paper-muted">
            {slide.subtitle}
          </p>
        ) : null}

        {slide.presenters ? (
          <div className="mt-4 flex items-center gap-3 rounded-full border border-paper-border bg-[#FAF9F5]/95 px-6 py-2 shadow-sm">
            <span className="h-3 w-3 rounded-full bg-accent-amber animate-pulse" />
            <span className="text-[20px] font-bold text-paper-ink">
              {slide.presenters}
            </span>
          </div>
        ) : null}
      </div>

      <div className="relative z-10 mt-2 w-full max-w-[1500px] rounded-3xl border-2 border-[#C7BDA9] bg-[#FAF8F3]/75 backdrop-blur-[2px] px-6 pt-5 pb-5 shadow-md">
        <div className="pointer-events-none absolute inset-x-8 bottom-[70px] h-3 rounded-full bg-[#6B4423]/22 blur-[1px]" />

        <div className="grid grid-cols-7 items-end gap-2">
          {CAST_LINEUP.map((member) => (
            <div
              key={member.id}
              data-cast-card
              className="flex flex-col items-center text-center"
            >
              <div className="flex h-[276px] items-end justify-center">
                {member.render()}
              </div>
              <p className="mt-1.5 text-[17.5px] font-extrabold text-paper-ink leading-tight">
                {member.name}
              </p>
              <p className="mt-0.5 font-ledger text-[15px] font-semibold text-[#57534E]">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
