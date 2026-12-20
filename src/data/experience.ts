// Positions and programs, newest first within each group.

export interface Position {
  title: string;
  org: string;
  unit?: string;
  location?: string;
  mentor?: string;
  start: string; // as displayed, e.g. "Jun 2025"
  end: string; // "Present" while ongoing
  url?: string;
  points?: string[];
}

export const research: Position[] = [
  {
    title: 'Assistant Researcher, Kumarapperuma Lab',
    org: 'UT Health San Antonio',
    unit: 'Research Imaging Institute and Glenn Biggs Institute for Alzheimer’s and Neurodegenerative Diseases',
    location: 'San Antonio, TX',
    mentor: 'Sidath C. Kumarapperuma, PhD, MBA',
    start: 'Jun 2025',
    end: 'Present',
    points: [
      'Initiated the lab’s TLR4 project, developing TLR4-targeted molecular imaging probes to track neuroinflammation in Alzheimer’s disease with PET.',
      'Mapped binding pockets on the TLR4/MD-2 complex (PyMOL, fpocket, AlphaFold, AutoDock Vina) to guide probe design; presenting author at AAIC and WMIC 2026.',
      'In vitro validation in HEK293 (HEK-Blue hTLR4), BV2 microglial and U-87 cell lines using confocal microscopy and flow cytometry; ELISA for TNF-α and IL-1β.',
      'Ga-68 elution, chelation and radiolabeling of a TLR4-binding aptamer with size-exclusion chromatography and HPLC/UHPLC quality control; assists with ex vivo murine and human brain-slice autoradiography.',
      'Works in an FDA-regulated cGMP radiopharmaceutical facility (radiation safety, BSL-2) with exposure to cyclotron production of ER-176, FDG, florbetapir and flortaucipir.',
      'Trained two high school students and an undergraduate in specific laboratory techniques.',
      'Funded by UTSA’s NSF S-STEM Work Study Research Training Program (2026 to present).',
    ],
  },
  {
    title: 'NIH Summer Internship Program (IRTA Fellow), Inglese Lab',
    org: 'National Center for Advancing Translational Sciences (NCATS), National Institutes of Health',
    unit: 'Division of Preclinical Innovation',
    location: 'Rockville, MD',
    mentor: 'James Inglese, PhD',
    start: 'May 2026',
    end: 'Aug 2026',
    points: [
      'Developed a Structural Dynamic Response (SDR) assay for serine hydroxymethyltransferase-2 (SHMT2) and optimized assay conditions for quantitative high-throughput screening (qHTS).',
      'Worked with CRISPR-edited cell lines and transient and lipid transfections across mammalian, insect and bacterial systems; validated by Western blot, NanoBlot, SDS-PAGE, BCA and MTT assays.',
      'Analyzed data by densitometry and dose-response curve fitting in GraphPad Prism, and wrote structural bioinformatics software to assist with protein-tag placement, which became Astra3.',
    ],
  },
  {
    title: 'High School Research Intern, Kumarapperuma Lab',
    org: 'UT Health San Antonio',
    unit: 'NISD Summer Internship Program, Research Imaging Institute',
    location: 'San Antonio, TX',
    start: 'Jun 2024',
    end: 'Aug 2024',
    points: [
      'Designed and modeled a TLR4-targeting peptide PET probe combining TLR4-binding, cell-penetrating and DOTA/Ga-68 chelating sequences; carried to the design stage, not synthesized; presented to faculty as an oral presentation.',
      'Supported radiochemistry, cyclotron production and imaging workflows; trained in HPLC, GC, NanoDrop, BSL-2 and radiation safety.',
    ],
  },
];

export const clinical: Position[] = [
  {
    title: 'Clinical Observer, Neurology',
    org: 'Gonzaba Medical Group',
    location: 'San Antonio, TX',
    mentor: 'Eithan Kotkowski, MD/PhD',
    start: 'Oct 2025',
    end: 'Present',
    points: [
      'Shadows weekly in the clinical management of Alzheimer’s disease, dementia and other neurological conditions (about 112 hours).',
      'Helps administer the Montreal Cognitive Assessment (MoCA) and observes consultations conducted in Spanish.',
      'Analyzes de-identified clinical and epidemiological data from the practice’s managed-care population to identify older adults at risk of cognitive decline before dementia is diagnosed; analysis ongoing.',
      'Curates and analyzes pre- and post-course assessment data for the Medical Spanish Terminology course at UT Health San Antonio.',
    ],
  },
];

export const programs: Position[] = [
  {
    title: 'Scholars Transforming Through Research (STR)',
    org: 'Council on Undergraduate Research',
    start: '2026',
    end: '2027',
    url: 'https://www.cur.org/cur-selects-its-2026-participants-for-the-str-program/',
    points: [
      'One of four UTSA undergraduates on the university’s team, in a national cohort of 146 undergraduate researchers from 39 institutions.',
      'Application-based training in research communication and policy advocacy, concluding with congressional meetings on Capitol Hill (March 2027).',
    ],
  },
  {
    title: 'McNair Scholar',
    org: 'Ronald E. McNair Postbaccalaureate Achievement Program, UTSA',
    start: '2025',
    end: 'Present',
    url: 'https://www.utsa.edu/studentsuccess/educational-outreach/mcnair.html',
    points: [
      'Federally funded TRIO program preparing students for doctoral study.',
      'Selected as the program’s first Scholar of the Month (October 2026).',
    ],
  },
  {
    title: 'NSF S-STEM Work Study Research Training Program (WSRTP) Trainee',
    org: 'The University of Texas at San Antonio',
    start: '2026',
    end: 'Present',
    url: 'https://sciences.utsa.edu/student-programs/wsrtp/',
    points: ['NSF-funded program that supports undergraduate research during the academic year; funds his UT Health San Antonio research.'],
  },
  {
    title: 'Science Scholars Program',
    org: 'College of Sciences, UTSA',
    mentor: 'Alexey Soshnev, PhD',
    start: '2026',
    end: 'Present',
    url: 'https://sciences.utsa.edu/student/undergraduate/science-scholars.html',
    points: [
      'Selective faculty-mentorship program; placed in the Research Careers, Graduate School and Scientific Communication group.',
    ],
  },
];

export const leadership: Position[] = [
  {
    title: 'Founder and Chief Instructor',
    org: 'Project BloodLine, 501(c)(3)',
    location: 'San Antonio, TX',
    start: 'Sep 2025',
    end: 'Present',
    url: 'https://andre-aguirre.github.io/project-bloodline/',
    points: [
      'Founded a nonprofit providing free, certified Stop the Bleed hemorrhage-control training to underserved and Hispanic communities; primary instructor for trainings reaching hundreds of participants.',
      'Certifies instructors, writes grant proposals and designs IRB-compliant surveys of community emergency preparedness with PhD-level mentors and statisticians.',
    ],
  },
  {
    title: 'Volunteer Spanish Medical Terminology Teaching Assistant',
    org: 'UT Health San Antonio',
    start: 'Oct 2025',
    end: 'Present',
    points: ['Leads review sessions and one-on-one practice in Spanish anatomical and clinical vocabulary for medical students.'],
  },
  {
    title: 'Fundraising Chair, then President',
    org: 'Medical Humanities Club, UTSA',
    start: 'Sep 2025',
    end: 'Present',
  },
  {
    title: 'Volunteer Fundraising Lead',
    org: 'Gabriella’s Smile Foundation',
    start: 'Jun 2023',
    end: 'Present',
    points: ['Led fundraising campaigns raising over $10,000 for pediatric cancer programs and coordinated outreach to local businesses.'],
  },
  {
    title: 'Mentors in Medicine and ME in Medicine',
    org: 'UT Health San Antonio',
    start: 'Summer 2025',
    end: '',
  },
];

export const employment: Position[] = [
  {
    title: 'Party Host Lead',
    org: 'Altitude Trampoline Park',
    start: 'Jul 2022',
    end: 'Jul 2025',
    points: ['Led high-volume and VIP events, trained new hosts and managed event logistics while in high school.'],
  },
];

export const education = {
  school: 'The University of Texas at San Antonio (UTSA)',
  degrees: 'B.S. Biology (Pre-Medical Concentration) and B.S. Neuroscience, double major',
  location: 'San Antonio, TX',
  expected: 'Expected May 2028',
  gpa: '3.96',
  credits: 'Entered with 66 dual-enrollment and AP credits',
  coursework: [
    'Genetics',
    'Introduction to Neuroscience',
    'Molecular and Cellular Neurobiology with Lab',
    'Calculus for the Biosciences',
    'Data Analysis and Visualization',
    'Technical Writing',
  ],
};

export const skills = {
  'Wet lab':
    'Mammalian cell culture, CRISPR-edited cell lines, transfection, Western blot, NanoBlot, SDS-PAGE, BCA, MTT, ELISA, flow cytometry, confocal microscopy, HPLC/UHPLC, SEC, Ga-68 elution and radiolabeling, autoradiography, qHTS assay development, cGMP, BSL-2',
  Computational:
    'Python, PyMOL, AutoDock Vina, Rosetta, AlphaFold, fpocket, GraphPad Prism (dose-response curve fitting), densitometry',
  Certifications: 'Stop the Bleed Instructor; BSL-2; Radiation Safety',
  Memberships:
    'World Molecular Imaging Society (student member); ISTAART, Immunity and Neurodegeneration and Neuroimaging PIAs; Texas Cave Management Association (TCMA)',
  Languages: 'English, Spanish (native)',
};
