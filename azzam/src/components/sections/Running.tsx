import { Photo } from "@/components/Photo";
import { RaceLog } from "@/components/RaceLog";
import { Reveal } from "@/components/Reveal";
import { SectionMark } from "@/components/SectionMark";
import { raceWork, races, records, stories } from "@/content/running";

export function Running() {
  return (
    <section id="running" className="bg-ink text-paper">
      {/* Opening: oversized title + records set like a results sheet */}
      <div className="mx-auto max-w-[1600px] px-5 pt-24 md:px-10 md:pt-40">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <SectionMark n="02" title="Running" dark className="md:col-span-2" />
          <div className="md:col-span-10">
            <Reveal>
              <h2 className="text-[clamp(3.25rem,10.5vw,11rem)] font-semibold uppercase leading-[0.84] tracking-[-0.05em]">
                Mostly road. <br />
                <span className="text-muted">Lately, the mountains.</span>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-8 max-w-xl text-[17px] leading-[1.7] text-paper/75">
                Most of my racing has been 5Ks on the road. Trail is newer — my first was Siksorogo Lawu in 2025. Training
                sits underneath all of it.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 md:mt-32">
          {records.map((r, i) => (
            <Reveal key={r.value} delay={i * 80}>
              <div className="grid items-end gap-x-6 gap-y-3 border-t border-paper/25 py-6 md:grid-cols-12 md:py-8">
                <p className="label text-muted md:col-span-2">
                  {r.surface}
                  <span className="block text-paper">{r.distance}</span>
                </p>
                <p className="figures font-semibold leading-[0.8] tracking-[-0.06em] text-[clamp(4.5rem,17vw,17rem)] md:col-span-8">
                  {r.value}
                </p>
                <p className="label text-paper/80 md:col-span-2 md:pb-3 md:text-right">{r.context}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Full-bleed race image */}
      <Reveal className="mt-16 md:mt-24">
        <Photo
          src="/images/siksorogo-trail-2025.jpg"
          alt="Umair picking his way down a root-covered trail under the trees at Siksorogo Lawu Ultra 2025"
          sizes="100vw"
          position="50% 52%"
          frameClassName="h-[72svh] md:h-[92svh]"
        />
        <p className="label mx-auto max-w-[1600px] px-5 pt-3 text-muted md:px-10">Siksorogo Lawu Ultra 2025 — 30K trail</p>
      </Reveal>

      {/* Race log */}
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <div className="mb-10 flex items-baseline justify-between gap-6 md:mb-14">
          <h3 className="label text-muted">Race log</h3>
          <p className="label text-muted">{races.length} entries</p>
        </div>
        <RaceLog races={races} />
      </div>

      {/* Story + training, asymmetric */}
      <div className="mx-auto grid max-w-[1600px] gap-16 px-5 pb-24 md:grid-cols-12 md:gap-6 md:px-10 md:pb-40">
        {stories.map((s) => (
          <Reveal key={s.kicker} className="md:col-span-6">
            <article className="border-t border-paper pt-6">
              <p className="label text-muted">Story · {s.kicker}</p>
              {s.title ? (
                <h3 className="mt-6 text-[clamp(2.5rem,5vw,5rem)] font-semibold uppercase leading-[0.9] tracking-[-0.04em]">
                  {s.title}
                </h3>
              ) : null}
              {s.body ? (
                <p
                  className={
                    s.title
                      ? "mt-8 max-w-lg text-[19px] leading-[1.6] text-paper/85 md:text-[21px]"
                      : "mt-6 max-w-xl text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.025em]"
                  }
                >
                  {s.body}
                </p>
              ) : (
                <p className="mt-8 max-w-lg border-l border-paper/30 pl-5 text-[15px] leading-relaxed text-paper/55">
                  Not written yet. The story of my first trail race will go here.
                </p>
              )}
              {s.facts ? (
                <dl className="mt-10 grid max-w-lg grid-cols-2 border-t border-paper/25">
                  {s.facts.map((f) => (
                    <div key={f.label} className="border-b border-paper/15 py-4 pr-4">
                      <dt className="label text-muted">{f.label}</dt>
                      <dd className="figures mt-1 text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold tracking-[-0.02em]">
                        {f.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </article>
          </Reveal>
        ))}

        <Reveal className="md:col-span-5 md:col-start-8 md:mt-24" delay={120}>
          <Photo
            src="/images/siksorogo-lawu-2025.jpg"
            alt="Umair high-fiving a spectator in the finish chute at Siksorogo Lawu Ultra 2025"
            ratio="4 / 5"
            position="50% 40%"
            sizes="(min-width: 768px) 40vw, 100vw"
            caption="Finish chute, Siksorogo Lawu Ultra 2025"
            dark
          />
        </Reveal>
      </div>

      {/* The other side of the tape */}
      <div className="border-t border-paper/15">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 py-16 md:grid-cols-12 md:gap-6 md:px-10 md:py-24">
          <div className="md:col-span-4">
            <h3 className="text-[clamp(1.75rem,2.8vw,2.5rem)] font-semibold leading-[1] tracking-[-0.03em]">
              From the other side <br className="hidden md:block" />
              of the tape.
            </h3>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-paper/65">
              Race days I&rsquo;ve spent pacing, sweeping, judging and working the water stations.
            </p>
          </div>
          <ul className="md:col-span-7 md:col-start-6">
            {raceWork.map((w) => (
              <li
                key={`${w.event}-${w.role}`}
                className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-paper/15 py-3 md:grid-cols-[4rem_1fr_14rem]"
              >
                <span className="label pt-1 text-muted">{w.year}</span>
                <span className="text-[16px]">{w.event}</span>
                <span className="label col-start-2 text-muted md:col-start-auto md:pt-1 md:text-right">{w.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
