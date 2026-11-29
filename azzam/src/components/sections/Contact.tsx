import { Reveal } from "@/components/Reveal";
import { SectionMark } from "@/components/SectionMark";
import { contact, site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" className="bg-ink text-paper">
      <div className="mx-auto flex min-h-[90svh] max-w-[1600px] flex-col px-5 pt-24 md:px-10 md:pt-40">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <SectionMark n="05" title="Contact" dark className="md:col-span-2" />
          <Reveal className="md:col-span-10">
            <h2 className="text-[clamp(3.5rem,12vw,12rem)] font-semibold leading-[0.84] tracking-[-0.05em]">
              <span className="uppercase">See you <br />
              out there</span>
              <span className="text-signal">.</span>
            </h2>
          </Reveal>
        </div>

        <Reveal className="mt-16 grid md:mt-24 md:grid-cols-12 md:gap-6" delay={100}>
          <ul className="border-t border-paper/25 md:col-span-10 md:col-start-3">
            {contact.map((c) => (
              <li key={c.label} className="border-b border-paper/25">
                {c.href ? (
                  <a
                    href={c.href}
                    className="group grid grid-cols-[6rem_1fr_auto] items-baseline gap-4 py-5 md:grid-cols-[10rem_1fr_auto]"
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <span className="label text-muted">{c.label}</span>
                    <span className="text-[clamp(1.25rem,2.6vw,2.25rem)] font-semibold tracking-[-0.02em] transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:translate-x-2">
                      {c.value}
                    </span>
                    <span aria-hidden="true" className="text-muted transition-colors group-hover:text-signal">
                      ↗
                    </span>
                  </a>
                ) : (
                  <div className="grid grid-cols-[6rem_1fr] items-baseline gap-4 py-5 md:grid-cols-[10rem_1fr]">
                    <span className="label text-muted">{c.label}</span>
                    <span className="text-[clamp(1.25rem,2.6vw,2.25rem)] tracking-[-0.02em] text-paper/40">{c.value}</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        <footer className="mt-auto flex flex-wrap items-center justify-between gap-4 py-8 pt-24">
          <p className="label text-muted">
            © {site.year} {site.name}
          </p>
          <p className="label text-muted">{site.location}</p>
          <a href="#top" className="label text-muted hover:text-paper">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
