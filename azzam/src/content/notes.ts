// Notes. Nothing has been written yet, so the list is empty and the section
// shows a "Nothing published yet" state.
//
// To add a note, copy this into the `notes` array and fill it in:
//
//   {
//     category: "Training",
//     title: "Your title",
//     excerpt: "One or two sentences that make someone want to read it.",
//     date: "2026-12-01",           // YYYY-MM-DD
//     readingTime: "4 min",
//     href: null,                    // later: a link to the full note
//   },

export const noteCategories = [
  "Running",
  "Training",
  "Coaching",
  "Sports science",
  "Personal reflections",
  "Lessons from racing",
] as const;

export type NoteCategory = (typeof noteCategories)[number];

export type Note = {
  category: NoteCategory;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  href: string | null;
};

export const notes: Note[] = [];
