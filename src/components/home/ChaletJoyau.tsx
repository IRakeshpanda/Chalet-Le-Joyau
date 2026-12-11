import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BedDouble, Flame, Users } from "lucide-react";

const facts = [
  { icon: BedDouble, label: "2 bedrooms" },
  { icon: Users, label: "Sleeps 4" },
  { icon: Flame, label: "Wood burner" },
];

export default function ChaletFeature() {
  return (
    <section
      id="stay"
      className="scroll-mt-24 border-t border-ink/10 bg-bone py-24 lg:py-36"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/5] overflow-hidden bg-sand sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src="/images/print-center.jpg"
                alt="Chalet le Joyau surrounded by trees in the Yorkshire Dales"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/60 to-transparent p-5">
                <p className="text-[10px] uppercase tracking-[0.22em] text-bone/70">
                  Lower field, Yorkshire Dales
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-ink/50">
              <span className="h-px w-8 bg-ink/30" />
              The stay
            </p>

            <h2 className="mt-6 font-serif text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.96] tracking-[-0.03em] text-ink">
              Chalet
              <span className="block italic text-moss">le Joyau</span>
            </h2>

            <p className="mt-7 max-w-md text-base leading-7 text-ink/65">
              A timber-framed hideaway at the edge of the valley. Wide windows,
              low morning light, and a wood burner for the evenings. Built for
              slow breakfasts and long walks that end after dark.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 border-y border-ink/10 py-5">
              {facts.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 text-sm text-ink/60"
                >
                  <Icon size={16} strokeWidth={1.5} />
                  {label}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/properties/chalet-le-joyau"
                className="group inline-flex items-center justify-center gap-2 bg-ink px-6 py-4 text-sm text-bone transition-colors hover:bg-moss"
              >
                Explore the chalet
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                href="/properties/chalet-le-joyau#book"
                className="inline-flex items-center justify-center border border-ink/20 px-6 py-4 text-sm text-ink transition-colors hover:border-ink"
              >
                Check availability
              </Link>
            </div>

            <p className="mt-6 text-xs leading-6 text-ink/40">
              Two minutes from the village pub. Twenty from the fell path.
              Dogs welcome by arrangement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}