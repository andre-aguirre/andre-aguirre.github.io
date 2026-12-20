// Short dated updates for the home page. Newest first. Keep each to one sentence.

export interface NewsItem {
  date: string; // as displayed
  text: string; // plain text; may include simple inline HTML links
}

export const news: NewsItem[] = [
  {
    date: 'Nov 2026',
    text: 'Received an Honorable Mention, placing 4th of 32 undergraduates, at the Fourth Annual Texas Three Minute Thesis Competition for “Finding a Signal Among Thousands.”',
  },
  { date: 'Oct 2026', text: 'Named the McNair Program’s first Scholar of the Month at UTSA.' },
  {
    date: 'Sep 2026',
    text: 'Presented TLR4 probe design work at the World Molecular Imaging Congress in Salt Lake City, with a second poster from the lab.',
  },
  {
    date: 'Aug 2026',
    text: 'Completed the NIH Summer Internship Program at NCATS and presented the SHMT2 Structural Dynamic Response assay at NIH Summer Poster Day.',
  },
  {
    date: 'Jul 2026',
    text: 'Presented in silico structural work on TLR4/MD-2 at the Alzheimer’s Association International Conference in London.',
  },
  {
    date: '2026',
    text: 'Selected for the Council on Undergraduate Research’s Scholars Transforming Through Research program, 2026–2027.',
  },
];
