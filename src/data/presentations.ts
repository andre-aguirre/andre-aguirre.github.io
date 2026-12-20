// Posters and talks, grouped by meeting. Newest meeting first.
// An asterisk after a name marks the presenting author.

export type Format = 'Poster' | 'Oral presentation';
export type Scope = 'International' | 'National' | 'Regional' | 'Institutional';

export interface Presentation {
  authors: string;
  title: string;
  format: Format;
  id?: string; // poster or abstract number
  date?: string; // only when it differs from the meeting date
  note?: string;
  links?: { label: string; url: string }[];
}

export interface Meeting {
  name: string;
  short?: string;
  location: string;
  date: string; // as displayed
  sortDate: string; // ISO, for ordering
  scope: Scope;
  peerReviewed?: boolean;
  items: Presentation[];
}

export const meetings: Meeting[] = [
  {
    name: 'Fourth Annual Texas Three Minute Thesis (3MT) Competition',
    location: 'Our Lady of the Lake University, San Antonio, TX',
    date: 'November 13, 2026',
    sortDate: '2026-11-13',
    scope: 'Regional',
    items: [
      {
        authors: 'Aguirre AA*',
        title: 'Finding a Signal Among Thousands',
        format: 'Oral presentation',
        note: 'Honorable Mention, 4th of 32 undergraduate presenters.',
      },
    ],
  },
  {
    name: 'World Molecular Imaging Congress',
    short: 'WMIC 2026',
    location: 'Salt Lake City, UT',
    date: 'September 8–11, 2026',
    sortDate: '2026-09-08',
    scope: 'International',
    peerReviewed: true,
    items: [
      {
        authors: 'Aguirre AA*, Perera WG, A’Keen CV, Gondowardojo DM, Kumarapperuma SC',
        title: 'TLR4 Targeting Probe Design Using in silico Structural Insights',
        format: 'Poster',
        id: '102',
      },
      {
        authors: 'Perera WG, Aguirre AA, Munoz A, A’Keen CV*, Gondowardojo DM, Kumarapperuma SC',
        title: 'Deciphering the Role of TLR4 in Alzheimer’s Disease Through Novel TLR4-Targeted Imaging Probes',
        format: 'Poster',
        id: '425',
      },
    ],
  },
  {
    name: 'NIH Summer Poster Day',
    location: 'Bethesda, MD',
    date: 'August 6, 2026',
    sortDate: '2026-08-06',
    scope: 'National',
    items: [
      {
        authors: 'Aguirre AA*, Counts S, Dranchak P, Oliphant E, Aitha M, Ciulla D, Inglese J',
        title:
          'Measurement of Serine Hydroxymethyltransferase-2 (SHMT2) Ligand Binding Using the Structural Dynamic Response (SDR) Assay Platform',
        format: 'Poster',
        id: '5-001',
      },
      {
        authors: 'Counts S, Aguirre AA, Duell S, Dranchak P, Oliphant E, Aitha M, Ciulla D, Inglese J',
        title:
          'Measurement of Aldo-Keto Reductase Ligand Binding Using the Structural Dynamic Response (SDR) Assay Platform',
        format: 'Poster',
        id: '5-003',
      },
    ],
  },
  {
    name: 'Alzheimer’s Association International Conference',
    short: 'AAIC 2026',
    location: 'London, United Kingdom',
    date: 'July 12–15, 2026',
    sortDate: '2026-07-12',
    scope: 'International',
    peerReviewed: true,
    items: [
      {
        authors: 'Aguirre AA*, Perera WG, Kumarapperuma SC',
        title: 'In Silico Structural Insights for Toll-Like Receptor-4 (TLR4) Targeted Imaging Probe Design',
        format: 'Poster',
        id: '2855',
      },
      {
        authors: 'A’Keen CV*, Perera WG, Aguirre AA, Gondowardojo DM, Kumarapperuma SC',
        title: 'Targeting VEGFR-3 to Image Lymphatic Dysfunction in Neurodegenerative Disease',
        format: 'Poster',
        id: '12955',
      },
    ],
  },
  {
    name: 'BASIS Shavano',
    location: 'San Antonio, TX',
    date: 'May 22, 2026',
    sortDate: '2026-05-22',
    scope: 'Institutional',
    items: [
      {
        authors: 'Wang A, Perera WG, Aguirre AA, Allen K, Munoz A, A’Keen CV, Kumarapperuma SC',
        title: 'Characterizing TLR4 Expression in Glioblastoma Cells: Implications for Molecular Imaging Targets',
        format: 'Poster',
      },
    ],
  },
  {
    name: 'UTSA Undergraduate Research Week',
    location: 'San Antonio, TX',
    date: 'April 20–24, 2026',
    sortDate: '2026-04-20',
    scope: 'Institutional',
    items: [
      {
        authors: 'Perera WG, Aguirre AA*, A’Keen CV, Gondowardojo DM, Kumarapperuma SC',
        title: 'Deciphering the Role of TLR4 in Alzheimer’s Disease Through Novel TLR4-Targeted Imaging Probes',
        format: 'Poster',
        id: '29',
        note: 'Honorable Mention.',
      },
    ],
  },
  {
    name: 'Mays Cancer Center Research Symposium',
    location: 'San Antonio, TX',
    date: 'February 5, 2026',
    sortDate: '2026-02-05',
    scope: 'Institutional',
    items: [
      {
        authors: 'Aguirre AA, Perera WG, Kumarapperuma SC',
        title: 'TLR4 Targeting Probe Design Using in silico Structural Insights',
        format: 'Poster',
      },
    ],
  },
  {
    name: '19th Annual Community Engaged Learning (CEL) Conference',
    location: 'San Antonio, TX',
    date: 'January 31, 2026',
    sortDate: '2026-01-31',
    scope: 'Regional',
    items: [
      {
        authors: 'Aguirre AA, Perera WG, Kumarapperuma SC',
        title: 'TLR4 Targeting Probe Design Using in silico Structural Insights',
        format: 'Poster',
      },
    ],
  },
  {
    name: 'Texas Alzheimer’s Research and Care Consortium (TARCC) Symposium',
    short: 'TARCC 2026',
    location: 'Austin, TX',
    date: 'January 22, 2026',
    sortDate: '2026-01-22',
    scope: 'Regional',
    items: [
      {
        authors: 'Perera WG, Aguirre AA*, A’Keen CV, Gondowardojo DM, Kumarapperuma SC',
        title: 'Deciphering the Role of TLR4 in Alzheimer’s Disease Through Novel TLR4-Targeted Imaging Probes',
        format: 'Poster',
        id: '122',
        links: [
          {
            label: 'Abstract (PDF)',
            url: 'https://www.txalzresearch.org/wp-content/uploads/2026/01/TARCC_2026_Poster_Abstracts_final.pdf#page=91',
          },
        ],
      },
      {
        authors: 'A’Keen CV*, Perera WG, Aguirre AA, Gondowardojo DM, Kumarapperuma SC',
        title:
          'Current and Emerging Targets for Glymphatic Drainage as It Relates to Neurodegeneration: A Comprehensive Review',
        format: 'Poster',
        id: '118',
        links: [
          {
            label: 'Abstract (PDF)',
            url: 'https://www.txalzresearch.org/wp-content/uploads/2026/01/TARCC_2026_Poster_Abstracts_final.pdf#page=87',
          },
        ],
      },
    ],
  },
  {
    name: 'Symposium of the Center for Innovative Drug Discovery (CIDD) and Target Discovery Core (TDC)',
    location: 'San Antonio, TX',
    date: 'December 3, 2025',
    sortDate: '2025-12-03',
    scope: 'Institutional',
    items: [
      {
        authors: 'Perera WG, Aguirre AA, A’Keen CV, Gondowardojo DM, Kumarapperuma SC',
        title: 'Development of TLR4 Targeted Imaging Probes',
        format: 'Poster',
      },
    ],
  },
  {
    name: 'UT Health San Antonio 28th Annual Medicine Research Day',
    location: 'San Antonio, TX',
    date: 'December 2, 2025',
    sortDate: '2025-12-02',
    scope: 'Institutional',
    items: [
      {
        authors: 'Aguirre AA*, Perera WG, Kumarapperuma SC',
        title: 'TLR4 Targeting Probe Design Using in silico Structural Insights',
        format: 'Poster',
        id: '57',
        note: 'Research Presentation Award, High School/Undergraduate category.',
      },
    ],
  },
  {
    name: 'NISD Summer Internship Program Presentation Day',
    location: 'UT Health San Antonio, San Antonio, TX',
    date: 'August 5, 2024',
    sortDate: '2024-08-05',
    scope: 'Institutional',
    items: [
      {
        authors: 'Aguirre AA*, Perera WG, Gondowardojo DM, Kumarapperuma SC',
        title: 'Development of Radiolabeled TLR4 Targeting Peptide for Tracking Neuroinflammation',
        format: 'Oral presentation',
      },
    ],
  },
];
