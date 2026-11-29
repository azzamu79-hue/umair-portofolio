import { Reveal } from "@/components/Reveal";
import { SectionMark } from "@/components/SectionMark";
import { noteCategories, notes, type Note } from "@/content/notes";

function NoteRow({ note, index }: { note: Note; index: number }) {
  const title = (
    <span className="text-[clamp(1.35rem,2.2vw,1.9rem)] font-semibold leading-tight tracking-[-0.02em]">{note.title}</span>
  );
  return (
    <article className="grid gap-3 border-t border-ink/20 py-7 md:grid-cols-12 md:gap-6">
      <p className="label figures text-warm md:col-span-2">{String(index + 1).padStart(2, "0")}</p>
      <h3 className="md:col-span-5">
        {note.href ? (
          <a href={note.href} className="decoration-1 underline-offset-[0.15em] hover:underline">
            {title}
          </a>
        ) : (
          title
        )}
      </h3>
      <div className="space-y-3 md:col-span-5">
        <p className="label flex flex-wrap gap-x-3 text-warm">
          <span className="text-ink">{note.category}</span>
          <span aria-hidden="true">/</span>
          <time dateTime={note.date}>{note.date}</time>
          <span aria-hidden="true">/</span>
          <span>{note.readingTime}</span>
        </p>
        <p className="text-[15px] leading-relaxed text-warm">{note.excerpt}</p>
      </div>
    </article>
  );
}

export function Notes() {
  // Empty: a compact band that says so honestly. With notes: a full editorial list.
  if (notes.length === 0) {
    return (
      <section id="notes" className="bg-paper">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-20 md:grid-cols-12 md:gap-6 md:px-10 md:py-28">
          <SectionMark n="04" title="Notes" className="md:col-span-2" />
          <Reveal className="md:col-span-4">
            <h2 className="text-[clamp(2.6rem,5vw,5rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
              Notes<span className="text-muted">, kept.</span>
            </h2>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8" delay={80}>
            <p className="border-t border-ink pt-5 text-[19px] font-semibold tracking-[-0.01em]">Nothing published yet.</p>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-warm">
              Thoughts on running, training and coaching will go here, written down so I can look back at them.
            </p>
            <p className="label mt-6 text-warm">{noteCategories.join(" · ")}</p>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section id="notes" className="bg-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <SectionMark n="04" title="Notes" className="md:col-span-2" />
          <div className="md:col-span-10">
            <Reveal>
              <h2 className="text-[clamp(3.5rem,12vw,12rem)] font-semibold leading-[0.82] tracking-[-0.05em]">
                Notes<span className="text-muted">, kept.</span>
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="mt-10 max-w-md text-[17px] leading-[1.7] text-warm">
                Thoughts and observations on running, training and coaching — written down so I can look back at them.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="mt-20 md:mt-28">
          {notes.map((note, i) => (
            <Reveal as="li" key={note.title} delay={i * 60}>
              <NoteRow note={note} index={i} />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
