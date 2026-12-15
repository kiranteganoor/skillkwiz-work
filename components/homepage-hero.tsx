"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    title: "Skill Assessment",
    description: "Evaluate skills with secure, reliable assessments and verified insights.",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    alt: "Identity verification for a secure skill assessment",
  },
  {
    title: "Quiz Excellence",
    description: "Interactive assessments designed to reveal real-world capabilities.",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    alt: "Professional completing an online assessment on a laptop",
  },
  {
    title: "Learning Journey",
    description: "Support continuous improvement with clear, actionable feedback.",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    alt: "Secure assessment centre",
  },
  {
    title: "Hiring Simplified",
    description: "Connect verified skills with the right opportunities and talent.",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    alt: "Skill library for candidate evaluation",
  },
];

export default function HomepageHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const move = (direction: number) => {
    setActive((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <section
      className="homepage-hero relative isolate overflow-hidden bg-[#061b43] text-white"
      aria-label="SkillKwiz featured services"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(0,168,232,.28),transparent_42%),linear-gradient(110deg,#061b43,#06498b)]" />
      <div className="relative mx-auto grid min-h-[570px] max-w-7xl items-center gap-10 px-6 pb-20 pt-32 md:grid-cols-[.9fr_1.1fr] md:pb-24">
        <div className="z-10 max-w-xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[.22em] text-[#f6c648]">SkillKwiz – Verified Skills, Simplified Hiring</p>
          <h1 className="mb-5 text-4xl font-bold leading-tight md:text-5xl">Authenticate Skills, Simplify Hiring</h1>
          <p className="mb-8 max-w-lg text-base leading-7 text-blue-50 md:text-lg">
            SkillKwiz ensures professionals are evaluated accurately in their chosen fields. Our secure testing centers provide authenticated skill assessments and instant access to verified reports.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/services" className="rounded-full bg-[#f73e5d] px-7 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#e72f50]">Get Started</Link>
            <Link href="/about" className="rounded-full border border-white/70 px-7 py-3 font-semibold text-white transition hover:bg-white/10">Learn More</Link>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-2xl">
          <div className="relative aspect-[1.55/1] overflow-hidden rounded-3xl border border-white/20 bg-white/10 shadow-2xl">
            {slides.map((slide, index) => (
              <div key={slide.title} className={`absolute inset-0 transition-opacity duration-700 ${index === active ? "opacity-100" : "pointer-events-none opacity-0"}`} aria-hidden={index !== active}>
                <Image src={slide.image} alt={slide.alt} fill priority={index === 0} sizes="(max-width: 768px) 100vw, 55vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061b43]/95 via-[#061b43]/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-[#f6c648]">0{index + 1} / 04</p>
                  <h2 className="text-2xl font-bold md:text-3xl">{slide.title}</h2>
                  <p className="mt-2 max-w-md text-sm leading-6 text-white/90 md:text-base">{slide.description}</p>
                </div>
              </div>
            ))}
            <button type="button" onClick={() => move(-1)} aria-label="Previous banner" className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#00418d] shadow hover:bg-white"><ChevronLeft /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next banner" className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#00418d] shadow hover:bg-white"><ChevronRight /></button>
          </div>
          <div className="mt-4 flex justify-center gap-2" aria-label="Choose banner">
            {slides.map((slide, index) => (
              <button key={slide.title} type="button" onClick={() => setActive(index)} aria-label={`Show banner ${index + 1}`} aria-pressed={active === index} className={`h-2.5 rounded-full transition-all ${active === index ? "w-9 bg-[#f6c648]" : "w-2.5 bg-white/60 hover:bg-white"}`} />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-2 w-full bg-gradient-to-r from-[#f73e5d] via-[#f6c648] to-[#00a8e8]" />
    </section>
  );
}
