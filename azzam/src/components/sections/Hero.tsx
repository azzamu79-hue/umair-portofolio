import Image from "next/image";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-paper">
      {/* Photo: full-bleed behind text on mobile, right-hand column on desktop */}
      <div className="absolute inset-0 -z-10 md:left-auto md:w-[46%]">
        <Image
          src="/images/hero-run.jpg"
          alt="Umair mid-stride on an evening run"
          fill
          preload
          sizes="(min-width: 768px) 46vw, 100vw"
          className="object-cover object-[50%_30%] grayscale-[0.2]"
        />
        <div className="absolute inset-0 bg-ink/55 md:bg-ink/10" />
        <div className="absolute inset-x-0 top-0 hidden h-40 bg-gradient-to-b from-ink/60 to-transparent md:block" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-end px-5 md:justify-between pb-8 pt-24 md:px-10 md:pb-10 md:pt-28">
        <div className="hidden md:block">
          <p className="label text-paper/80">
            Based in
            <span className="block">{site.location}</span>
          </p>
        </div>

        <div>
          <h1 className="font-semibold uppercase leading-[0.84] tracking-[-0.045em] text-[clamp(3.6rem,13.5vw,14rem)]">
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="rise">A work in</span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="rise" style={{ ["--rise-delay" as string]: "120ms" }}>
                progress<span className="text-signal">.</span>
              </span>
            </span>
          </h1>

          <div className="mt-8 grid gap-6 md:mt-10 md:grid-cols-12 md:items-end">
            <p className="font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] italic leading-[1.05] md:col-span-6">
              Runner. Coach. <br className="md:hidden" />
              Sports science student.
            </p>
            <p className="max-w-sm text-[15px] leading-relaxed text-paper/85 md:col-span-5 md:col-start-1 md:row-start-2">
              I&rsquo;m Umair. I run, I coach runners, and I study how training actually works. This is where I keep
              track of all three.
            </p>
            <p className="label text-paper/70 md:hidden">
              Based in {site.location}
            </p>
            <a
              href="#about"
              className="label group inline-flex items-center gap-3 self-end text-paper/80 hover:text-paper md:col-span-2 md:col-start-11 md:row-start-2 md:justify-self-end"
            >
              Scroll
              <span aria-hidden="true" className="inline-block transition-transform duration-500 group-hover:translate-y-1">
                ↓
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
