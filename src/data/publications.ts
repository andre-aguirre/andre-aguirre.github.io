// Scholarly output. Add new items at the top of their group.
//
// status:
//   'published'         appeared in a journal, with a DOI
//   'released'          software or data deposited with a persistent identifier
//   'presented'         abstract accepted and presented at a meeting
//   'under-review'      submitted to a journal and in peer review
//   'submitted'         submitted, not yet in review
//   'in-preparation'    written or being written, not yet submitted
//
// Authors are written as on the CV ("Aguirre AA"). The site bolds Andre's name
// automatically; an asterisk marks the presenting author.

export type Status =
  | 'published'
  | 'released'
  | 'presented'
  | 'under-review'
  | 'submitted'
  | 'in-preparation';

export type Kind = 'article' | 'review' | 'preprint' | 'software' | 'abstract';

export interface Publication {
  id: string;
  kind: Kind;
  status: Status;
  authors: string;
  title: string;
  venue?: string;
  year: number;
  date?: string; // ISO date, used for sorting and structured data
  doi?: string;
  pmid?: string;
  links?: { label: string; url: string }[];
  note?: string;
}

export const statusLabel: Record<Status, string> = {
  published: 'Published',
  released: 'Released',
  presented: 'Presented',
  'under-review': 'Under review',
  submitted: 'Submitted',
  'in-preparation': 'In preparation',
};

export const kindLabel: Record<Kind, string> = {
  article: 'Research article',
  review: 'Review article',
  preprint: 'Preprint',
  software: 'Software',
  abstract: 'Conference abstract',
};

export const publications: Publication[] = [
  // Manuscripts
  {
    id: 'tlr4-review',
    kind: 'review',
    status: 'in-preparation',
    authors: 'Aguirre AA, Perera WG, Kumarapperuma SC',
    title:
      'The TLR4 Neuroimmune Axis in Alzheimer’s Disease: Mechanistic Insights for Novel Diagnostics and Therapeutics Development',
    year: 2026,
  },
  {
    id: 'astra3-paper',
    kind: 'article',
    status: 'in-preparation',
    authors: 'Aguirre AA, Dranchak P, Inglese J',
    title:
      'Astra3: Protein Structure Comparison Software to Guide Tag Placement for Quantitative High-Throughput Screening (qHTS)',
    year: 2026,
  },

  // Software
  {
    id: 'astra3-software',
    kind: 'software',
    status: 'released',
    authors: 'Aguirre AA',
    title: 'Astra3: Toolkit for Reproducible Protein Structure Analysis and Comparison',
    venue: 'Zenodo',
    year: 2026,
    doi: '10.5281/zenodo.22928159',
    links: [
      { label: 'Website', url: 'https://andre-aguirre.github.io/Astra3/' },
      { label: 'GitHub', url: 'https://github.com/andre-aguirre/Astra3' },
    ],
  },

  // Conference abstracts from peer-reviewed meetings
  {
    id: 'wmic-2026-102',
    kind: 'abstract',
    status: 'presented',
    authors: 'Aguirre AA*, Perera WG, A’Keen CV, Gondowardojo DM, Kumarapperuma SC',
    title: 'TLR4 Targeting Probe Design Using in silico Structural Insights',
    venue: 'World Molecular Imaging Congress (WMIC), Salt Lake City, UT. Poster #102',
    year: 2026,
    date: '2026-09-08',
  },
  {
    id: 'wmic-2026-425',
    kind: 'abstract',
    status: 'presented',
    authors: 'Perera WG, Aguirre AA, Munoz A, A’Keen CV*, Gondowardojo DM, Kumarapperuma SC',
    title: 'Deciphering the Role of TLR4 in Alzheimer’s Disease Through Novel TLR4-Targeted Imaging Probes',
    venue: 'World Molecular Imaging Congress (WMIC), Salt Lake City, UT. Poster #425',
    year: 2026,
    date: '2026-09-08',
  },
  {
    id: 'aaic-2026-2855',
    kind: 'abstract',
    status: 'presented',
    authors: 'Aguirre AA*, Perera WG, Kumarapperuma SC',
    title: 'In Silico Structural Insights for Toll-Like Receptor-4 (TLR4) Targeted Imaging Probe Design',
    venue: 'Alzheimer’s Association International Conference (AAIC), London, UK. Poster #2855',
    year: 2026,
    date: '2026-07-12',
  },
  {
    id: 'aaic-2026-12955',
    kind: 'abstract',
    status: 'presented',
    authors: 'A’Keen CV*, Perera WG, Aguirre AA, Gondowardojo DM, Kumarapperuma SC',
    title: 'Targeting VEGFR-3 to Image Lymphatic Dysfunction in Neurodegenerative Disease',
    venue: 'Alzheimer’s Association International Conference (AAIC), London, UK. Poster #12955',
    year: 2026,
    date: '2026-07-12',
  },
  {
    id: 'tarcc-2026-122',
    kind: 'abstract',
    status: 'presented',
    authors: 'Perera WG, Aguirre AA*, A’Keen CV, Gondowardojo DM, Kumarapperuma SC',
    title: 'Deciphering the Role of TLR4 in Alzheimer’s Disease Through Novel TLR4-Targeted Imaging Probes',
    venue: 'Texas Alzheimer’s Research and Care Consortium (TARCC) Symposium, Austin, TX. Poster #122',
    year: 2026,
    date: '2026-01-22',
    links: [
      {
        label: 'Abstract (PDF)',
        url: 'https://www.txalzresearch.org/wp-content/uploads/2026/01/TARCC_2026_Poster_Abstracts_final.pdf#page=91',
      },
    ],
  },
  {
    id: 'tarcc-2026-118',
    kind: 'abstract',
    status: 'presented',
    authors: 'A’Keen CV*, Perera WG, Aguirre AA, Gondowardojo DM, Kumarapperuma SC',
    title:
      'Current and Emerging Targets for Glymphatic Drainage as It Relates to Neurodegeneration: A Comprehensive Review',
    venue: 'Texas Alzheimer’s Research and Care Consortium (TARCC) Symposium, Austin, TX. Poster #118',
    year: 2026,
    date: '2026-01-22',
    links: [
      {
        label: 'Abstract (PDF)',
        url: 'https://www.txalzresearch.org/wp-content/uploads/2026/01/TARCC_2026_Poster_Abstracts_final.pdf#page=87',
      },
    ],
  },
];
