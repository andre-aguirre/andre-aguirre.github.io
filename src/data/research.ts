// Research projects, grouped by institution. Each project says what is
// complete, what is under way and what is planned. Only presented or
// published results appear here; unpublished data stays off the site.

export type Stage = 'Completed' | 'Ongoing' | 'Planned' | 'In preparation';

export interface Project {
  id: string; // also the anchor on /research/
  title: string;
  dates: string;
  stage: Stage;
  question: string;
  background: string;
  approach: string;
  role: string;
  presented?: string; // results already presented in public abstracts
  status: { stage: Stage; text: string }[];
  presentations?: string[]; // short references; full entries on /presentations/
}

export interface Group {
  institution: string;
  lab: string;
  unit: string;
  pi: string;
  dates: string;
  url?: string;
  projects: Project[];
}

export const groups: Group[] = [
  {
    institution: 'UT Health San Antonio',
    lab: 'Kumarapperuma Lab',
    unit: 'Research Imaging Institute and Glenn Biggs Institute for Alzheimer’s and Neurodegenerative Diseases',
    pi: 'Sidath C. Kumarapperuma, PhD, MBA',
    dates: '2024, 2025 to present',
    projects: [
      {
        id: 'tlr4-md2-structure',
        title: 'Structural analysis of the TLR4/MD-2 complex for imaging probe design',
        dates: '2025 to present',
        stage: 'Ongoing',
        question:
          'Where on the TLR4/MD-2 complex could a small molecule or imaging probe bind, and which residues should it avoid so that the probe does not itself change whether the receptor signals?',
        background:
          'Toll-like receptor 4 (TLR4) is a pattern recognition receptor that, with its co-receptor MD-2, recognizes bacterial lipopolysaccharide (LPS). In the brain it is expressed mainly by microglia, and aggregated amyloid-β and hyperphosphorylated tau can activate TLR4-dependent signaling. A probe that binds TLR4 could therefore report on the innate immune component of Alzheimer’s disease, which the established neuroinflammation PET target, the translocator protein (TSPO), does not distinguish by activation state.',
        approach:
          'Starting from the crystal structure of human TLR4/MD-2 bound to LPS (PDB 3FXI), he removed non-protein components, isolated the heterodimer and removed LPS to expose the cavity it occupies. Candidate pockets were detected and scored for druggability with fpocket, and their lining residues were mapped in PyMOL and compared with the literature on LPS recognition and receptor dimerization.',
        role: 'Devised and carried out the pocket analysis; leads the project’s structural work.',
        presented:
          'The selected pocket overlaps MD-2’s LPS-binding cavity, with a volume of about 941 Å³ and a druggability score of 0.984 on a 0 to 1 scale. It is strongly hydrophobic, as expected for a site that holds five of LPS’s six lipid chains, and is lined by MD-2 Phe121, Phe126 and Tyr131, with TLR4 Phe440 and Phe463 of the partner receptor nearby. Because the pocket comes from a ligand-bound structure at 3.10 Å resolution, it is an induced-fit cavity rather than the unbound site.',
        status: [
          { stage: 'Completed', text: 'Pocket detection, druggability scoring and residue mapping (presented at AAIC and WMIC 2026).' },
          { stage: 'Ongoing', text: 'Docking candidate ligands into this pocket and other promising sites to rank them for synthesis.' },
        ],
        presentations: ['AAIC 2026, Poster #2855', 'WMIC 2026, Poster #102', 'UT Health Medicine Research Day 2025, Poster #57'],
      },
      {
        id: 'tlr4-aptamer-probes',
        title: 'Aptamer-based fluorescent and PET probes for imaging TLR4',
        dates: '2025 to present',
        stage: 'Ongoing',
        question:
          'How much TLR4 is available at the cell surface under different inflammatory conditions, and can a TLR4-binding DNA aptamer carry a fluorescent or gallium-68 label while still binding cells?',
        background:
          'A probe can only bind the receptor a cell presents on its surface, and TLR4 is internalized after it is stimulated. Knowing how surface TLR4 changes with stimulus, time and the surrounding medium sets what a TLR4 scan could report. The project, whose experimental design is led by postdoctoral fellow Sandun Perera, PhD, evaluates a TLR4-binding aptamer as the targeting molecule for both fluorescent and PET probes.',
        approach:
          'HEK-Blue hTLR4 cells, BV2 microglia and U-87 cells are stimulated with LPS across doses, times and serum conditions. Surface TLR4 is measured with antibodies and a fluorescein-labeled aptamer by flow cytometry and confocal microscopy, and TNF-α and IL-1β are measured by ELISA. For PET, a DOTA-conjugated aptamer is radiolabeled with gallium-68 and checked by size-exclusion chromatography and HPLC/UHPLC.',
        role:
          'Performs most of the bench work, from cell culture and treatments to flow cytometry and confocal sample preparation and cytokine ELISAs; co-designs some experiments; selected the chelator with Dr. Perera; performs Ga-68 radiolabeling.',
        status: [
          { stage: 'Ongoing', text: 'Characterization of surface TLR4 and aptamer binding across stimulation conditions; Ga-68 radiolabeling of the DOTA-conjugated aptamer.' },
          {
            stage: 'Planned',
            text: 'Radioligand binding with competition, TLR4-negative controls, stability testing, autoradiography of Alzheimer’s model and control mouse brain sections, and stimulation with amyloid-β in place of LPS.',
          },
        ],
        presentations: ['WMIC 2026, Poster #425', 'TARCC 2026, Poster #122', 'UTSA Undergraduate Research Week 2026, Poster #29'],
      },
      {
        id: 'tlr4-review',
        title: 'The TLR4 neuroimmune axis in Alzheimer’s disease (review)',
        dates: '2025 to present',
        stage: 'In preparation',
        question:
          'How does TLR4 signaling change across the stages of Alzheimer’s disease, and what does that mean for designing diagnostics and therapeutics against it?',
        background:
          'TLR4 has been reported as both protective and harmful in Alzheimer’s disease models. Probe and drug design depend on which signaling arm is active, in which cells and at what stage.',
        approach:
          'A first-author review covering TLR4 biochemistry, MyD88- and TRIF-dependent signaling, physiology, pharmacological modulation and imaging. It compares innate immune signaling in Alzheimer’s disease, COVID-19 and type 2 diabetes, evaluates published TLR4 PET probes, and maps the MD-2, TLR4 and LPS contacts that differ between mouse and human receptors.',
        role: 'First author: literature synthesis, mechanistic analysis and writing, with co-authors W. G. Perera and S. C. Kumarapperuma.',
        status: [{ stage: 'In preparation', text: 'Manuscript in preparation.' }],
      },
      {
        id: 'tlr4-peptide-2024',
        title: 'Design of a radiolabeled TLR4-targeting peptide',
        dates: 'Summer 2024',
        stage: 'Completed',
        question: 'Could a single peptide combine TLR4 binding, cell penetration and a gallium-68 chelator to track neuroinflammation by PET?',
        background:
          'This high school internship project, in the NISD Summer Internship Program, brought TLR4 into the lab as a target.',
        approach:
          'He designed and modeled a peptide joining TLR4-binding, cell-penetrating and DOTA/Ga-68 chelating sequences.',
        role: 'Designed and modeled the peptide; presented it to faculty as an oral presentation.',
        status: [{ stage: 'Completed', text: 'Carried to the design stage; the peptide was not synthesized.' }],
        presentations: ['NISD Summer Internship Program Presentation Day 2024, oral presentation'],
      },
    ],
  },
  {
    institution: 'National Institutes of Health',
    lab: 'Inglese Lab',
    unit: 'National Center for Advancing Translational Sciences (NCATS), Division of Preclinical Innovation',
    pi: 'James Inglese, PhD',
    dates: 'May to August 2026',
    projects: [
      {
        id: 'shmt2-sdr',
        title: 'Structural Dynamic Response assay development for SHMT2',
        dates: 'May to August 2026',
        stage: 'Completed',
        question:
          'Can the Structural Dynamic Response (SDR) assay reliably detect ligand binding to serine hydroxymethyltransferase-2 (SHMT2) for high-throughput screening?',
        background:
          'The Inglese lab develops assay technologies for drug discovery, including SDR, which detects ligand binding through changes in luminescence from a luciferase-fragment tag fused to a target protein. SHMT2 is a mitochondrial enzyme involved in one-carbon metabolism and a potential cancer-metabolism target.',
        approach:
          'Using a CRISPR-edited MOLT4 cell line expressing HiBiT-tagged SHMT2, he prepared and validated cell lysates, developed the SDR assay for high-throughput screening, and characterized ligand responses using dose-response analysis.',
        role:
          'Developed the SHMT2 SDR assay from an engineered cell line through assay optimization and screening readiness. He also wrote structural bioinformatics software to assist with protein-tag placement, which became Astra3.',
        status: [{ stage: 'Completed', text: 'Assay development completed during the internship and presented at NIH Summer Poster Day 2026.' }],
        presentations: ['NIH Summer Poster Day 2026, Poster #5-001', 'NIH Summer Poster Day 2026, Poster #5-003 (co-author)'],
      },
    ],
  },
  {
    institution: 'Gonzaba Medical Group',
    lab: 'Neurology clinic',
    unit: 'Clinical research collaboration',
    pi: 'Eithan Kotkowski, MD/PhD',
    dates: '2025 to present',
    projects: [
      {
        id: 'cognitive-decline-records',
        title: 'Identifying older adults at risk of cognitive decline in managed-care records',
        dates: '2025 to present',
        stage: 'Ongoing',
        question:
          'Which older adults in a managed-care population show signs of cognitive decline before dementia is diagnosed?',
        background:
          'Alzheimer’s disease begins years before diagnosis. Routine clinical records may hold earlier signals that could bring patients to evaluation sooner.',
        approach: 'Analysis of de-identified clinical and epidemiological data from the practice’s managed-care population.',
        role: 'Runs the analysis under Dr. Kotkowski’s supervision.',
        status: [{ stage: 'Ongoing', text: 'Analysis ongoing.' }],
      },
    ],
  },
];

// Co-authored work led by other members of the Kumarapperuma Lab.
export const collaborations = [
  'Targeting VEGFR-3 to image lymphatic dysfunction in neurodegenerative disease (C. V. A’Keen, AAIC 2026)',
  'Glymphatic drainage targets in neurodegeneration (C. V. A’Keen, TARCC 2026)',
  'TLR4 expression in glioblastoma cells as a molecular imaging target (A. Wang, 2026)',
];
