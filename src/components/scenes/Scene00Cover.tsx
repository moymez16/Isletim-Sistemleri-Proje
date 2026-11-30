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

const CAST_LINEUP = [
  {
    id: 'tutun-abi',
    name: 'Tütün Abi',
    role: 'Tütün İçicisi',
    render: () => <TutunAbi className="h-[246px] w-auto" idleDelay={0.0} />,
  },
  {
    id: 'kagit-kardes',
    name: 'Kağıt Kardeş',
    role: 'Kağıt İçicisi',
    render: () => <KagitKardes className="h-[240px] w-auto" idleDelay={0.35} />,
  },
  {
    id: 'kibrit-reis',
    name: 'Kibrit Reis',
    role: 'Kibrit İçicisi',
    render: () => <KibritReis className="h-[238px] w-auto" idleDelay={0.7} />,
  },
  {
    id: 'os-garson',
    name: 'OS Garson',
    role: 'Agent A / B / C',
    render: () => <OsGarson className="h-[262px] w-auto" idleDelay={0.2} />,
  },
  {
    id: 'hamamcan-tek',
    name: 'Hamamcan Tek (Pusher A)',
    role: 'Tütün Gözcüsü',
    render: () => <HamamcanTek className="h-[276px] w-auto" idleDelay={0.5} />,
  },
  {
    id: 'pusher-b',
    name: 'Pusher B',
    role: 'Kağıt Gözcüsü',
    render: () => <PusherB className="h-[276px] w-auto" idleDelay={0.85} />,
  },
  {
    id: 'pusher-c',
    name: 'Pusher C',
    role: 'Kibrit Gözcüsü',
    render: () => <PusherC className="h-[276px] w-auto" idleDelay={1.15} />,
  },
];

/**
 * Slayt 0 — Sinematik Kapak & 7 Hamam Böcekli Büyük Kadro Sahnesi (R tekrar oynatma destekli)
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
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', overwrite: 'auto' },
      );
      gsap.fromTo(
        cards,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.52,
          stagger: 0.055,
          delay: 0.1,
          ease: 'power2.out',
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
      <div className="pointer-events-none absolute inset-x-24 top-6 h-56 rounded-full bg-amber-500/[0.06] blur-3xl" />

      <div
        data-cover-hero
        className="relative z-10 flex max-w-5xl flex-col items-center text-center"
      >
        <h1 className="text-[66px] font-extrabold leading-[1.04] tracking-tight text-paper-ink">
          {slide.title}
        </h1>

        {slide.subtitle ? (
          <p className="mt-3 text-[28px] font-semibold text-paper-muted">
            {slide.subtitle}
          </p>
        ) : null}

        {slide.presenters ? (
          <div className="mt-5 flex items-center gap-3 rounded-full border border-paper-border bg-[#FAF9F5] px-6 py-2 shadow-sm">
            <span className="h-3 w-3 rounded-full bg-accent-amber" />
            <span className="text-[20px] font-bold text-paper-ink">
              {slide.presenters}
            </span>
          </div>
        ) : null}
      </div>

      <div className="relative z-10 mt-3 w-full max-w-[1500px] rounded-3xl border border-paper-border/90 bg-paper-stage/85 px-6 pt-5 pb-5 shadow-sm">
        <div className="pointer-events-none absolute inset-x-6 bottom-[68px] h-2.5 rounded-full bg-[#8B5A2B]/20" />

        <div className="grid grid-cols-7 items-end gap-2">
          {CAST_LINEUP.map((member) => (
            <div
              key={member.id}
              data-cast-card
              className="flex flex-col items-center text-center"
            >
              <div className="flex h-[280px] items-end justify-center">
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
