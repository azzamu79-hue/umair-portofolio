// Site-wide facts. Edit here; components read from this file.

export const site = {
  name: "Umair Ansharullah Azzam",
  shortName: "Umair",
  // TODO: replace with the real domain once deployed (used for SEO + sitemap).
  url: "https://umairazzam.vercel.app",
  description:
    "Umair — runner, coach and sports science student, based in Yogyakarta & Tenggarong.",
  roles: ["Runner", "Coach", "Sports science student"],
  location: "Yogyakarta & Tenggarong",
  year: 2026, // footer copyright year
};

export type ContactLink = {
  label: string;
  value: string;
  href: string | null; // null = not set yet, rendered as a placeholder
};

export const contact: ContactLink[] = [
  { label: "Instagram", value: "@umairazzm", href: "https://instagram.com/umairazzm" },
  // To add Threads later:
  // { label: "Threads", value: "@yourhandle", href: "https://www.threads.net/@yourhandle" },
  { label: "Email", value: "azzamu79@gmail.com", href: "mailto:azzamu79@gmail.com" },
];

export const nav = [
  { href: "#about", label: "About" },
  { href: "#running", label: "Running" },
  { href: "#coaching", label: "Coaching" },
  { href: "#notes", label: "Notes" },
  { href: "#contact", label: "Contact" },
];
