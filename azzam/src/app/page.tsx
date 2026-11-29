import { Nav } from "@/components/Nav";
import { About } from "@/components/sections/About";
import { Coaching } from "@/components/sections/Coaching";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Notes } from "@/components/sections/Notes";
import { Running } from "@/components/sections/Running";

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="label sr-only z-[70] bg-paper px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Running />
        <Coaching />
        <Notes />
        <Contact />
      </main>
    </>
  );
}
