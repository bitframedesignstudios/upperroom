"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Marcellus } from "next/font/google";

import { slides } from "@/lib/site";

const heroFont = Marcellus({ subsets: ["latin"], weight: "400" });

const round =
  "flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/60 text-halo transition-colors hover:bg-gold hover:text-plum";

function Icon({ d }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const go = (n) => setIndex((n + slides.length) % slides.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex((index + 1) % slides.length), 6000);
    return () => clearTimeout(timer);
  }, [index, playing]);

  return (
    <section aria-roledescription="carousel" aria-label="Highlights" className="relative h-[calc(100svh-4.5rem)] min-h-[32rem] overflow-hidden bg-plum text-white sm:h-[calc(100svh-2.5rem)]">
      {slides.map((s, i) => (
        <div key={s.title} inert={i !== index}
          style={s.image ? { backgroundImage: `linear-gradient(#140e18a6, #140e18cc), url(${s.image})` } : undefined}
          className={`absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_50%_35%,#3d2a47,#17101b_75%)] bg-cover bg-center px-6 pb-24 text-center transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}>
          <div className="max-w-4xl">
            <h2 className={`${heroFont.className} text-balance text-5xl leading-[1.1] tracking-wide text-white sm:text-6xl lg:text-8xl`}>
              {s.title}
            </h2>
            <div className="mx-auto mt-6 h-px w-24 bg-gold" />
            <p className="mx-auto mt-6 max-w-xl text-balance text-xl text-white/85 md:text-2xl">{s.text}</p>
            <Link href={s.href} className="mt-10 inline-block rounded-full bg-gold px-9 py-3.5 font-semibold text-plum transition-colors hover:bg-halo">
              {s.cta}
            </Link>
          </div>
        </div>
      ))}

      <div className="absolute inset-x-0 bottom-24 flex items-center justify-center gap-3 px-4 sm:bottom-32">
        <button type="button" onClick={() => go(index - 1)} aria-label="Previous slide" className={round}>
          <Icon d="M15 5l-7 7 7 7" />
        </button>

        <div className="flex items-center">
          {slides.map((s, i) => (
            <button type="button" key={s.title} onClick={() => go(i)} aria-label={`Slide ${i + 1}`} aria-current={i === index} className="px-1 py-4">
              <span className={`block h-1 rounded-full transition-all duration-300 ${i === index ? "w-10 bg-gold" : "w-5 bg-white/35"}`} />
            </button>
          ))}
        </div>

        <button type="button" onClick={() => go(index + 1)} aria-label="Next slide" className={round}>
          <Icon d="M9 5l7 7-7 7" />
        </button>
        <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause slideshow" : "Play slideshow"} className={round}>
          <Icon d={playing ? "M9 6v12M15 6v12" : "M8 5l11 7-11 7z"} />
        </button>
      </div>
    </section>
  );
}