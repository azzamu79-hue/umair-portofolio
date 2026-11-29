// Running archive. Add a race to `races`, a record to `records`,
// or a story to `stories` — the Running section renders them automatically.

export type RunRecord = {
  value: string; // the time, as you want it printed
  distance: string;
  context: string;
  surface: "Road" | "Trail" | "Track";
};

export const records: RunRecord[] = [
  { value: "17:58", distance: "5K", context: "Personal best", surface: "Road" },
  { value: "6:01:59", distance: "30K", context: "Siksorogo Lawu Ultra", surface: "Trail" },
];

export type Race = {
  year: string; // "" if unknown
  name: string;
  distance: string;
  result: string;
  surface: "Road" | "Trail" | "Track";
  image?: { src: string; alt: string; position?: string };
};

export const races: Race[] = [
  {
    year: "2026",
    name: "Chicken & Egg Run",
    distance: "5K",
    result: "2nd, Male",
    surface: "Road",
    image: {
      src: "/images/chicken-egg-run-2026-race.jpg",
      alt: "Umair checking his watch mid-stride on Malioboro during Chicken & Egg Run 2026",
      position: "50% 55%",
    },
  },
  {
    year: "2025",
    name: "Siksorogo Lawu Ultra",
    distance: "30K",
    result: "184th / 1,600",
    surface: "Trail",
    image: {
      src: "/images/siksorogo-road-2025.jpg",
      alt: "Umair running along a mountain road during Siksorogo Lawu Ultra 2025",
      position: "55% 45%",
    },
  },
  {
    year: "2025",
    name: "H&R Run",
    distance: "5K",
    result: "1st",
    surface: "Road",
    image: {
      src: "/images/hr-run-2025-race.jpg",
      alt: "Umair running in a red race shirt during the H&R Run 2025 5K",
      position: "45% 50%",
    },
  },
  {
    year: "2025",
    name: "Platinum Fun Run",
    distance: "5K",
    result: "2nd",
    surface: "Road",
    image: {
      src: "/images/platinum-fun-run-2025-race.jpg",
      alt: "Umair running past flowering shrubs during the Platinum Fun Run 2025",
      position: "60% 55%",
    },
  },
];

// Race days spent on the other side of the tape (from the CV).
export const raceWork: { year: string; event: string; role: string }[] = [
  { year: "2026", event: "Merapi Ultra Clave", role: "Sweeper, 36K" },
  { year: "2026", event: "Bank Jateng Borobudur Marathon", role: "Elite water station" },
  { year: "2026", event: "Coast To Coast Night Trail Ultra", role: "Official" },
  { year: "2025", event: "Lustrum Administrasi Publik UNY", role: "Pacer, 5K" },
  { year: "2025", event: "O2SN & PORDA DIY Athletics", role: "Track judge" },
];

export type Story = {
  kicker: string;
  title?: string; // optional: without a title, the body is set large
  body: string | null; // null = placeholder until written
  facts?: { label: string; value: string }[];
};

export const stories: Story[] = [
  {
    kicker: "First trail race · Siksorogo Lawu Ultra 2025",
    body:
      "Not every part of the journey is fast or effortless, but every part is worth it. These are the miles that shape the story.",
    facts: [
      { label: "Category", value: "30K" },
      { label: "Elevation gain", value: "2,050 m" },
      { label: "Time", value: "6:01:59" },
      { label: "Overall", value: "184 / 1,600" },
    ],
  },
];
