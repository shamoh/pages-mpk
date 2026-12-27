// The content of /matfyz/: a signpost for the studies at MFF UK. Change the texts and links here.
// The page is public: no private information (grades, logins, contacts, schedules).

interface Material {
  title: string;
  url: string;
}

interface Subject {
  title: string;
  teacher: string;
  /** the official page of the subject */
  url: string;
  /** our own study materials */
  materials: Material[];
}

interface Semester {
  /** used in the link to the chapter, e.g. /matfyz/#semestr-1 */
  number: number;
  /** e.g. "zimní 2026/2027" */
  term: string;
  intro: string;
  subjects: Subject[];
}

/** One semester = one chapter; the page always shows the newest one first. */
export const semesters: Semester[] = [
  {
    number: 1,
    term: 'zimní 2026/2027',
    intro:
      'Na MFF UK probíhá v aktuálním akademickém roce 2026/2027 1. semestr (zimní) s výukou od 29. září 2026 do 8. ledna 2027 a zkouškovým obdobím od 11. ledna do 14. února 2027.',
    subjects: [
      {
        title: 'Programování pro fyziky (1.r)',
        teacher: 'Tomáš Ledvinka',
        url: 'https://utf.mff.cuni.cz/~ledvinka/?196608',
        materials: [{ title: 'Python ku zkoušce příprava', url: 'https://claude.ai/artifact/3BcKyhfoksaR9t7nUcTrrZ' }],
      },
      {
        title: 'Lineární algebra I (pro fyziky), NOFY141, ZS 2026/27',
        teacher: 'Dalibor Šmíd',
        url: 'https://www.karlin.mff.cuni.cz/~smid/pmwiki/pmwiki.php?n=Main.LAproFZS2627',
        materials: [{ title: 'Lineární algebra ku zkoušce příprava', url: 'https://claude.ai/artifact/DiY2qoJPySC2tdyRh1ye6H' }],
      },
    ],
  },
];
