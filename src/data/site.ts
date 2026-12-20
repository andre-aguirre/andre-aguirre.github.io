// Identity and profile information used across the whole site and in the
// structured data. Change a fact here once and every page follows.

export const SITE_URL = 'https://andre-aguirre.github.io';

export const person = {
  name: 'Andre Aguirre',
  givenName: 'Andre',
  familyName: 'Aguirre',
  // Other forms of the name that appear on ORCID, posters and documents.
  alternateNames: ['Andre A. Aguirre', 'Andre Alain Aguirre'],
  // One identifier for the person, referenced from every page.
  id: `${SITE_URL}/#person`,
  jobTitle: 'Assistant Researcher',
  shortLine: 'Neuroscience and molecular imaging',
  location: 'San Antonio, Texas',
  // Research correspondence (UT Health). Used on the home page, footer and CV.
  email: 'aguirrea4@uthscsa.edu',
  emails: {
    research: 'aguirrea4@uthscsa.edu',
    utsa: 'andre.aguirre@my.utsa.edu',
    personal: 'andreaguirre20@outlook.com',
  },
  languages: ['English', 'Spanish'],
  // Used for meta descriptions and the Person description.
  description:
    'Andre Aguirre is a Biology and Neuroscience undergraduate at The University of Texas at San Antonio who develops TLR4-targeted molecular imaging probes for neuroinflammation in Alzheimer’s disease at UT Health San Antonio.',
};

// Profiles that belong to Andre Aguirre. Each one appears in sameAs.
// Add Google Scholar, ResearchGate or an institutional page here when they exist.
export const profiles = [
  { label: 'ORCID', handle: '0009-0002-7238-4878', url: 'https://orcid.org/0009-0002-7238-4878' },
  { label: 'LinkedIn', handle: 'andre-alain-aguirre', url: 'https://www.linkedin.com/in/andre-alain-aguirre/' },
  { label: 'GitHub', handle: 'andre-aguirre', url: 'https://github.com/andre-aguirre' },
];

export const orcid = profiles[0];

export const cv = {
  href: '/Andre-Aguirre-CV.pdf',
  updated: 'December 2026',
};

// Current affiliations, shown on the home page and in the Person entity.
export const affiliations = [
  {
    role: 'B.S. Biology (Pre-Medical Concentration) and B.S. Neuroscience, expected May 2028',
    org: 'The University of Texas at San Antonio',
    url: 'https://www.utsa.edu/',
    type: 'CollegeOrUniversity',
  },
  {
    role: 'Assistant Researcher, Kumarapperuma Lab',
    org: 'UT Health San Antonio',
    unit: 'Research Imaging Institute and Glenn Biggs Institute for Alzheimer’s and Neurodegenerative Diseases',
    url: 'https://www.uthscsa.edu/',
    type: 'Organization',
  },
];

export const interests = [
  'Alzheimer’s disease',
  'Neuroinflammation',
  'Neuroimmunology',
  'Molecular imaging',
  'PET radiotracer development',
  'TLR4 signaling',
  'Structural bioinformatics',
  'Drug discovery and repurposing',
  'Translational neuroscience',
];

// Terms for the Person knowsAbout property. Kept to fields with real work behind them.
export const knowsAbout = [
  'Alzheimer’s disease',
  'Neuroinflammation',
  'Neuroimmunology',
  'Molecular imaging',
  'Positron emission tomography',
  'Radiopharmaceutical chemistry',
  'Toll-like receptor 4',
  'Microglia',
  'Structural bioinformatics',
  'Computational structural biology',
  'Drug discovery',
  'Quantitative high-throughput screening',
  'Translational neuroscience',
];

export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/research/', label: 'Research' },
  { href: '/publications/', label: 'Publications' },
  { href: '/presentations/', label: 'Presentations' },
  { href: '/experience/', label: 'Experience' },
  { href: '/honors/', label: 'Honors' },
  { href: '/projects/', label: 'Projects' },
  { href: '/cv/', label: 'CV' },
  { href: '/contact/', label: 'Contact' },
];
