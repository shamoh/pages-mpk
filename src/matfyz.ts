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

interface GeneralLink {
  title: string;
  url: string;
  /** one short sentence, only when the title does not say enough */
  description?: string;
}

/** Several short links on one line, e.g. "Menzy: Troja · Albertov". */
interface GeneralLinkRow {
  title: string;
  links: GeneralLink[];
}

interface GeneralLinkGroup {
  title: string;
  links: (GeneralLink | GeneralLinkRow)[];
}

/** The side panel: general links that do not belong to a single semester, in groups. */
export const generalLinkGroups: GeneralLinkGroup[] = [
  {
    title: 'Studium',
    links: [
      { title: 'SIS', url: 'https://is.cuni.cz/studium/', description: 'Zápis předmětů, rozvrh, zkoušky.' },
      { title: 'Moodle UK', url: 'https://dl1.cuni.cz/' },
      { title: 'Harmonogram roku', url: 'https://www.mff.cuni.cz/studium/obecne/harm.htm' },
      { title: 'Knihovna MFF UK', url: 'https://www.mff.cuni.cz/cs/knihovna' },
      {
        title: 'Matfyz Wiki',
        url: 'https://wiki.matfyz.cz/',
        description: 'Od studentů pro studenty: předměty, státnice, tipy pro prváky.',
      },
    ],
  },
  {
    title: 'Život na fakultě',
    links: [
      {
        title: 'Matfyzák',
        url: 'https://matfyzak.cz/wp/',
        description: 'Spolek studentů a přátel MFF UK: ples, šifrovačka a další akce.',
      },
      {
        title: 'Menzy',
        links: [
          { title: 'Troja', url: 'https://kam-septim-fe.is.cuni.cz/menu?canteen=17&view=week' },
          { title: 'Albertov', url: 'https://kam-septim-fe.is.cuni.cz/menu?canteen=12&view=week' },
          { title: 'všechny', url: 'https://kam.cuni.cz/KAM-361.html' },
        ],
      },
    ],
  },
  {
    title: 'Nástroje',
    links: [
      { title: 'WolframAlpha', url: 'https://www.wolframalpha.com/' },
      { title: 'Overleaf', url: 'https://www.overleaf.com/' },
      { title: 'Dokumentace Pythonu', url: 'https://docs.python.org/3/' },
    ],
  },
];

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
