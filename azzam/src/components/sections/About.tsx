import { Reveal } from "@/components/Reveal";
import { SectionMark } from "@/components/SectionMark";
import { education } from "@/content/coaching";

const facts = [
  { k: "Based", v: "Yogyakarta & Tenggarong, Indonesia" },
  { k: "Leads", v: "Founder & Director, Mahakam Run Lab" },
  { k: "Studying", v: `${education.what}, ${education.where}` },
  { k: "Runs", v: "Road · Distance · Trail" },
  { k: "Coaches", v: "Kids to adults" },
];

export function About() {
  return (
    <section id="about" className="bg-paper">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-24 md:grid-cols-12 md:gap-x-6 md:px-10 md:py-40">
        <SectionMark n="01" title="About" className="md:col-span-2" />

        <div className="md:col-span-10">
          <Reveal>
            <h2 className="max-w-[14ch] text-[clamp(2.6rem,7vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.04em]">
              Still figuring things out.{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-warm">One run at a time.</span>
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-10 md:gap-6">
            <Reveal className="md:col-span-5 md:col-start-1" delay={80}>
              <div className="space-y-5 text-[17px] leading-[1.7] md:text-[19px]">
                <p>
                  I&rsquo;m a distance runner and a running coach. I race on the road, I&rsquo;ve started running
                  trails, and most of my week happens on or around a track — training myself, or standing at the side
                  with a stopwatch for someone else.
                </p>
                <p>
                  I study Sports Coaching Education at Universitas Negeri Yogyakarta. What keeps me interested is the
                  part of running you can&rsquo;t see from the finish line: how training actually works, why some
                  weeks come together and others don&rsquo;t, and what it takes to get a little better over time.
                </p>
              </div>
            </Reveal>

            <Reveal className="md:col-span-4 md:col-start-7" delay={160}>
              <dl className="border-t border-ink">
                {facts.map((f) => (
                  <div key={f.k} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-ink/15 py-4">
                    <dt className="label pt-0.5 text-warm">{f.k}</dt>
                    <dd className="text-[15px] leading-snug">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
