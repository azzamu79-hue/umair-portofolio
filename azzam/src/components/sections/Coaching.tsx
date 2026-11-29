import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { SectionMark } from "@/components/SectionMark";
import { coachingRoles, education, principles, qualifications } from "@/content/coaching";

export function Coaching() {
  return (
    <section id="coaching" className="bg-stone">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <SectionMark n="03" title="Coaching" className="md:col-span-2" />
          <div className="md:col-span-7 md:col-start-6">
            <Reveal>
              <h2 className="text-[clamp(2.6rem,6vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
                Training is more <br className="hidden md:block" />
                than a plan.
              </h2>
            </Reveal>
          </div>
        </div>

        {/* Intro + lead photo, offset */}
        <div className="mt-16 grid gap-12 md:mt-28 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-5 md:col-start-3">
            <div className="space-y-5 text-[17px] leading-[1.7] md:text-[19px]">
              <p>
                A plan on paper is a guess until it meets a real athlete in a real week. So I try to start with the
                person — what they want, what their days look like, how they&rsquo;ve trained before — and build from
                there.
              </p>
              <p className="text-warm">
                I coach kids learning to run and jump, school athletes heading to competition, university teams, and
                fitness sessions for active adults and kids. Each group needs something different, which is most of what makes it
                interesting.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Wide documentary photo: the coach watching, athletes running away from camera */}
        <Reveal className="mt-16 md:mt-24">
          <Photo
            src="/images/cecs-practical.jpg"
            alt="Umair, on the left, watching athletes run a session on a stadium track during the World Athletics CECS Level 1 practical"
            sizes="(min-width: 1600px) 1520px, 100vw"
            position="30% 70%"
            frameClassName="aspect-[4/3] md:aspect-[2/1]"
            caption="Practical session, World Athletics CECS Level 1 — that’s me on the left"
          />
        </Reveal>

        {/* Principles: an editorial numbered list, not cards */}
        <div className="mt-24 md:mt-36">
          <h3 className="label mb-6 text-warm">How I think about it</h3>
          <ol className="border-t border-ink">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 40}>
                <div className="group grid gap-2 border-b border-ink/20 py-6 md:grid-cols-12 md:items-baseline md:gap-6 md:py-8">
                  <span className="label figures pt-1 text-warm md:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[clamp(1.6rem,3.4vw,3rem)] font-semibold leading-[1] tracking-[-0.03em] transition-transform duration-500 ease-[var(--ease-out-quint)] md:col-span-6 md:group-hover:translate-x-2">
                    {p.title}
                  </span>
                  <span className="max-w-md text-[15px] leading-relaxed text-warm md:col-span-5">{p.line}</span>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Photo strip, deliberately uneven */}
        <div className="mt-24 grid grid-cols-2 gap-4 md:mt-36 md:grid-cols-12 md:gap-6">
          <Reveal className="col-span-2 md:col-span-6">
            <Photo
              src="/images/track-group.jpg"
              alt="A training group lined up on a red athletics track, pointing at the camera"
              ratio="16 / 10"
              position="50% 52%"
              sizes="(min-width: 768px) 50vw, 100vw"
              caption="Training group, on the track"
            />
          </Reveal>
          <Reveal className="md:col-span-3 md:mt-32" delay={80}>
            <Photo
              src="/images/kids-drills.jpg"
              alt="A child running through a cone course during a SELABORA UNY kids athletics session"
              ratio="3 / 4"
              position="50% 70%"
              sizes="(min-width: 768px) 25vw, 50vw"
              caption="Kids Athletics, SELABORA UNY"
            />
          </Reveal>
          <Reveal className="md:col-span-3 md:mt-64" delay={160}>
            <Photo
              src="/images/porsenigama.jpg"
              alt="UGM Faculty of Engineering athletes holding up medals and certificates at PORSENIGAMA 2026"
              ratio="3 / 4"
              position="50% 76%"
              sizes="(min-width: 768px) 25vw, 50vw"
              caption="UGM Engineering, PORSENIGAMA 2026"
            />
          </Reveal>
        </div>

        {/* Facts, set small: one compact band instead of two long lists */}
        <div className="mt-24 grid gap-10 border-t border-ink pt-8 md:mt-36 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-7">
            <h3 className="label mb-4 text-warm">Where I coach</h3>
            <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {coachingRoles.map((r) => (
                <li key={r.where} className="text-[15px] leading-snug">
                  {r.href ? (
                    <a
                      href={r.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
                    >
                      {r.where}
                      <span aria-hidden="true" className="ml-1 text-warm">↗</span>
                    </a>
                  ) : (
                    r.where
                  )}
                  {r.when ? <span className="label ml-2 text-warm">{r.when}</span> : null}
                  <span className="block text-[14px] text-warm">{r.what}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <h3 className="label mb-4 text-warm">Qualifications</h3>
            <ul className="space-y-2">
              {qualifications.map((q) => (
                <li key={q.name} className="text-[15px] leading-snug">
                  {q.name} <span className="text-warm">— {q.detail}</span>
                </li>
              ))}
              <li className="text-[15px] leading-snug">
                {education.what} <span className="text-warm">— {education.where}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
