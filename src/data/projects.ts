// Software and other projects. Each gets its own anchor on /projects/.

export interface SoftwareProject {
  id: string;
  name: string;
  summary: string;
  description: string[];
  role: string;
  dates: string;
  license?: string;
  platforms?: string[];
  doi?: string;
  links: { label: string; url: string }[];
  // Fields for SoftwareSourceCode / SoftwareApplication structured data.
  schema?: { type: 'SoftwareApplication' | 'WebApplication' | 'Organization'; category?: string; repo?: string; url: string };
}

export const projects: SoftwareProject[] = [
  {
    id: 'astra3',
    name: 'Astra3',
    summary: 'Toolkit for reproducible protein structure analysis and comparison.',
    description: [
      'Astra3 is a free, open-source desktop application that compares protein structures, draws them and writes up what it measured. It superimposes structures, reports RMSD, compares their termini by displacement, rotation, solvent-accessible area, B-factor and ligand proximity, runs batches, and records every input, engine and version in its reports.',
      'It began as Python code written during his NIH internship to assist with choosing between N- and C-terminal tag placement for high-throughput screening assays. It now has its own structural engine, with PyMOL and UCSF ChimeraX as optional engines.',
    ],
    role: 'Creator and lead developer',
    dates: '2026 to present',
    license: 'GPL-3.0',
    platforms: ['macOS', 'Windows (Microsoft Store)'],
    doi: '10.5281/zenodo.22928159',
    links: [
      { label: 'Website', url: 'https://andre-aguirre.github.io/Astra3/' },
      { label: 'Source on GitHub', url: 'https://github.com/andre-aguirre/Astra3' },
      { label: 'Microsoft Store', url: 'https://apps.microsoft.com/detail/9PKK58GQP8QX' },
      { label: 'doi:10.5281/zenodo.22928159', url: 'https://doi.org/10.5281/zenodo.22928159' },
    ],
    schema: {
      type: 'SoftwareApplication',
      category: 'ScientificApplication',
      repo: 'https://github.com/andre-aguirre/Astra3',
      url: 'https://andre-aguirre.github.io/Astra3/',
    },
  },
  {
    id: 'project-bloodline',
    name: 'Project BloodLine',
    summary: 'Free Stop the Bleed training in English and Spanish across San Antonio.',
    description: [
      'Project BloodLine is a 501(c)(3) nonprofit he founded in 2025 to teach free, certified Stop the Bleed hemorrhage-control classes to underserved and Hispanic communities in San Antonio. He is its primary instructor, certifies new instructors, writes grant proposals and designs IRB-compliant surveys of community emergency preparedness with PhD-level mentors and statisticians.',
      'He also built and maintains the organization’s bilingual website.',
    ],
    role: 'Founder and Chief Instructor',
    dates: '2025 to present',
    links: [
      { label: 'Website', url: 'https://andre-aguirre.github.io/project-bloodline/' },
      { label: 'Source on GitHub', url: 'https://github.com/andre-aguirre/project-bloodline' },
    ],
    schema: { type: 'Organization', url: 'https://andre-aguirre.github.io/project-bloodline/' },
  },
  {
    id: 'utsa-kits',
    name: 'UTSA Kits',
    summary: 'Prototype map of the nearest bleeding control kit on UTSA’s campuses.',
    description: [
      'An unofficial prototype, built under Project BloodLine, that finds the nearest bleeding control kit on UTSA’s campuses with one tap and gives walking directions to it.',
    ],
    role: 'Developer',
    dates: '2026',
    links: [
      { label: 'Prototype', url: 'https://andre-aguirre.github.io/utsa-kits/' },
      { label: 'Source on GitHub', url: 'https://github.com/andre-aguirre/utsa-kits' },
    ],
    schema: { type: 'WebApplication', category: 'HealthApplication', repo: 'https://github.com/andre-aguirre/utsa-kits', url: 'https://andre-aguirre.github.io/utsa-kits/' },
  },
];
