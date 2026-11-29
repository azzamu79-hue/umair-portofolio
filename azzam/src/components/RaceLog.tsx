"use client";

import Image from "next/image";
import { useState } from "react";
import type { Race } from "@/content/running";

/** Results table. On desktop, hovering or focusing a row swaps the photo beside it. */
export function RaceLog({ races }: { races: Race[] }) {
  const withImages = races.filter((r) => r.image);
  const [active, setActive] = useState(0);
  const activeRace = races[active];
  const shown = activeRace?.image ? activeRace : withImages[0];

  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-6">
      <div className="md:col-span-7">
        <div className="label hidden grid-cols-[4rem_1fr_4rem_6rem] gap-4 border-b border-paper/25 pb-3 text-muted md:grid">
          <span>Year</span>
          <span>Race</span>
          <span>Dist.</span>
          <span className="text-right">Result</span>
        </div>
        <ul>
          {races.map((race, i) => (
            <li
              key={`${race.name}-${race.year}`}
              onMouseEnter={() => setActive(i)}
              className={`group grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 border-b border-paper/15 py-5 transition-colors duration-300 md:grid-cols-[4rem_1fr_4rem_6rem] md:py-6 ${
                active === i ? "md:text-paper" : "md:text-paper/55"
              }`}
            >
              <span className="label order-3 col-span-2 text-muted md:order-none md:col-span-1">
                {race.year || "—"} <span className="md:hidden">· {race.distance} · {race.surface}</span>
              </span>
              <span className="text-[clamp(1.35rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em]">
                {race.name}
                <span className="label ml-3 hidden align-middle text-muted md:inline">{race.surface}</span>
              </span>
              <span className="label hidden md:block">{race.distance}</span>
              <span className="figures text-[15px] font-medium md:text-right">{race.result}</span>
            </li>
          ))}
        </ul>
      </div>

      {shown?.image ? (
        <div className="hidden md:col-span-4 md:col-start-9 md:block">
          <div className="sticky top-24">
            <div className="relative aspect-[4/5] overflow-hidden bg-ash">
              {withImages.map((r) => (
                <Image
                  key={r.image!.src}
                  src={r.image!.src}
                  alt={r.image!.alt}
                  fill
                  sizes="33vw"
                  className={`object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-out-quint)] ${
                    r === shown ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                  }`}
                  style={{ objectPosition: r.image!.position ?? "center" }}
                />
              ))}
            </div>
            <p className="label mt-3 text-muted">
              {shown.name} {shown.year} — {shown.distance}, {shown.result}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
