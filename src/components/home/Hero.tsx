"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const prints = [
  {
    src: "/images/print-left.jpg",
    alt: "A quiet corner of the stone cottage",
    label: "Hill View Cottage",
  },
  {
    src: "/images/print-centre.jpg",
    alt: "The chalet framed by open countryside",
    label: "Chalet le Joyau",
  },
  {
    src: "/images/print-right.jpg",
    alt: "Drystone walls and a wide Yorkshire sky",
    label: "The valley",
  },
];

function HeroCopy() {
  return (
    <div className="max-w-4xl">
      <p className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-bone/70">
        <span className="h-px w-10 bg-bone/50" />
        Yorkshire Dales, England
      </p>

      <h1 className="mt-6 font-serif text-[clamp(3.2rem,9vw,7.5rem)] leading-[0.94] tracking-[-0.03em] text-bone">
        <span className="block">Two homes.</span>
        <span className="block italic text-bone/85">One valley.</span>
      </h1>

      <p className="mt-7 max-w-xl text-base leading-7 text-bone/70 sm:text-lg">
        A stone cottage and a chalet set among drystone walls, open fields,
        and quiet northern skies. Stay for a weekend, or stay for a while.
      </p>

      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link
          href="#stay"
          className="group inline-flex items-center justify-center gap-2 bg-bone px-6 py-4 text-sm font-medium text-ink transition-colors hover:bg-moss hover:text-bone"
        >
          Explore the cottages
          <ArrowDown
            size={16}
            className="transition-transform group-hover:translate-y-0.5"
          />
        </Link>

        <Link
          href="/properties/chalet-le-joyau#book"
          className="group inline-flex items-center justify-center gap-2 border border-bone/30 px-6 py-4 text-sm text-bone transition-colors hover:border-bone hover:bg-bone/10"
        >
          Check availability
          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </div>
  );
}

function StaticHero() {
  return (
    <>
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="A stone cottage beneath a wide Yorkshire sky"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/20 to-ink/85" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/40 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-14 pt-32 lg:px-10 lg:pb-20">
          <HeroCopy />
        </div>
      </section>

      <section className="bg-bone px-6 py-12 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-3">
          {prints.map((print) => (
            <div key={print.src} className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={print.src}
                alt={print.alt}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-bone/80">
                  {print.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function ScrollHero() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  

  const titleY = useTransform(scrollYProgress, [0, 0.18], [0, -90]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);
  const ctaOpacity = useTransform(scrollYProgress, [0.02, 0.14], [1, 0]);

  const imageScale = useTransform(scrollYProgress, [0.08, 0.46], [1, 0.68]);
  const imageY = useTransform(scrollYProgress, [0.08, 0.46], [0, -70]);

  const printsOpacity = useTransform(scrollYProgress, [0.3, 0.5], [0, 1]);

  const leftY = useTransform(scrollYProgress, [0.3, 0.68], [180, 0]);
  const centreY = useTransform(scrollYProgress, [0.36, 0.74], [220, 0]);
  const rightY = useTransform(scrollYProgress, [0.33, 0.71], [180, 0]);

  const copyOpacity = useTransform(scrollYProgress, [0.64, 0.84], [0, 1]);
  const copyY = useTransform(scrollYProgress, [0.64, 0.84], [28, 0]);

  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  return (
    <div ref={sectionRef} className="relative h-[240vh] bg-bone">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-bone">
        <motion.div
          style={{ scale: imageScale, y: imageY }}
          className="absolute inset-0 origin-center"
        >
          <Image
            src="/images/hero.jpg"
            alt="A stone cottage beneath a wide Yorkshire sky"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/20 to-ink/85" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/40 via-transparent to-transparent" />
        </motion.div>

        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="absolute inset-x-0 bottom-0 z-20 mx-auto w-full max-w-7xl px-6 pb-16 lg:px-10 lg:pb-20"
        >
          <HeroCopy />
        </motion.div>

        <motion.div
          style={{ opacity: scrollCueOpacity }}
          className="absolute bottom-8 right-8 z-20 hidden items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-bone/60 lg:flex"
        >
          Scroll to unfold
          <ArrowDown size={14} />
        </motion.div>

        <motion.div
          style={{ opacity: printsOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-[15vh] z-30 mx-auto flex max-w-6xl items-end justify-center gap-4 px-6 lg:gap-7"
        >
          <motion.div
            style={{ y: leftY }}
            className="relative aspect-[4/5] w-[24%] overflow-hidden border-[6px] border-bone shadow-[0_24px_60px_rgba(30,36,33,0.18)]"
          >
            <Image
              src={prints[0].src}
              alt={prints[0].alt}
              fill
              sizes="24vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            style={{ y: centreY }}
            className="relative aspect-[3/4] w-[32%] -translate-y-10 overflow-hidden border-[6px] border-bone shadow-[0_30px_80px_rgba(30,36,33,0.24)]"
          >
            <Image
              src={prints[1].src}
              alt={prints[1].alt}
              fill
              sizes="32vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            style={{ y: rightY }}
            className="relative aspect-[4/5] w-[24%] overflow-hidden border-[6px] border-bone shadow-[0_24px_60px_rgba(30,36,33,0.18)]"
          >
            <Image
              src={prints[2].src}
              alt={prints[2].alt}
              fill
              sizes="24vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: copyOpacity, y: copyY }}
          className="absolute inset-x-0 bottom-[5vh] z-40 mx-auto w-full max-w-7xl px-6 lg:px-10"
        >
          <div className="max-w-xl border-t border-ink/20 pt-5">
            <p className="text-sm leading-7 text-ink/70">
              Two quiet places, a few minutes apart. One looks across the
              valley from stone walls and old beams; the other sits lower,
              wrapped in timber and morning light.
            </p>
            <Link
              href="#stay"
              className="mt-4 inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-moss"
            >
              Find your stay
              <ArrowDown size={14} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(query.matches);

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  if (isMobile || reduceMotion) {
    return <StaticHero />;
  }

  return <ScrollHero />;
}