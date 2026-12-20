// Honors, awards and scholarships, newest first.

export interface Honor {
  title: string;
  by: string;
  date: string;
  year: number;
  note?: string;
  amount?: string;
}

export const honors: Honor[] = [
  {
    title: 'Honorable Mention, Fourth Annual Texas Three Minute Thesis (3MT) Competition',
    by: 'Our Lady of the Lake University',
    date: 'November 2026',
    year: 2026,
    note: 'Placed 4th of 32 undergraduate presenters.',
  },
  {
    title: 'McNair Scholar of the Month',
    by: 'Ronald E. McNair Postbaccalaureate Achievement Program, UTSA',
    date: 'October 2026',
    year: 2026,
    note: 'The program’s first Scholar of the Month.',
  },
  {
    title: 'Distinguished First-Year Student Award',
    by: 'College of Sciences, The University of Texas at San Antonio',
    date: '2026',
    year: 2026,
    note: 'Sole recipient.',
  },
  {
    title: 'Honorable Mention, UTSA Undergraduate Research Week',
    by: 'The University of Texas at San Antonio',
    date: 'April 2026',
    year: 2026,
    amount: '$200',
  },
  {
    title: 'Dean’s List',
    by: 'The University of Texas at San Antonio',
    date: 'Spring 2026',
    year: 2026,
  },
  {
    title: 'Research Presentation Award, High School/Undergraduate category',
    by: 'UT Health San Antonio 28th Annual Medicine Research Day',
    date: 'December 2025',
    year: 2025,
    amount: '$300',
  },
  {
    title: 'President’s List',
    by: 'The University of Texas at San Antonio',
    date: 'Fall 2025',
    year: 2025,
  },
];

export const scholarships: Honor[] = [
  {
    title: 'Office of Undergraduate Research Scholarship',
    by: 'The University of Texas at San Antonio',
    date: 'Summer 2026',
    year: 2026,
    amount: '$1,500',
  },
  {
    title: 'Merit and Need-Based Full-Tuition Scholarship',
    by: 'The University of Texas at San Antonio',
    date: '2025 to present',
    year: 2025,
  },
];

// Competitive programs are listed in full on the Experience page; these are
// the selections shown alongside honors.
export const selections = [
  { title: 'NIH Summer Internship Program (IRTA Fellow)', by: 'National Center for Advancing Translational Sciences', date: '2026' },
  { title: 'Scholars Transforming Through Research (STR)', by: 'Council on Undergraduate Research', date: '2026–2027' },
  { title: 'McNair Scholar', by: 'Ronald E. McNair Postbaccalaureate Achievement Program, UTSA', date: '2025 to present' },
  { title: 'NSF S-STEM WSRTP Trainee', by: 'The University of Texas at San Antonio', date: '2026 to present' },
];
