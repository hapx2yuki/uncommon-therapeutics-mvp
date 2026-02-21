import type { PipelineCandidate } from "@/lib/types";

export const pipelineCandidates: PipelineCandidate[] = [
  {
    id: "ut-crispr-01",
    name: "UT-CRISPR-01",
    modality: "crispr",
    target: "MECP2 Gene",
    indication: "Rett Syndrome",
    phase: "preclinical",
    progressPercent: 35,
    description:
      "CRISPR-based gene editing therapy designed to correct pathogenic MECP2 mutations at the DNA level, providing permanent restoration of MECP2 function.",
    mechanism:
      "Optimized Cas9 + guide RNA system targeting MECP2 mutations with AAV-based neuronal delivery.",
    status: "Preclinical studies ongoing",
  },
  {
    id: "ut-aso-01",
    name: "UT-ASO-01",
    modality: "aso",
    target: "MECP2 RNA",
    indication: "Rett Syndrome",
    phase: "preclinical",
    progressPercent: 30,
    description:
      "Antisense oligonucleotide therapy to upregulate MECP2 expression from the wild-type allele on the inactive X chromosome.",
    mechanism:
      "Sequence-specific ASO targeting MECP2 silencing regulatory elements for intrathecal delivery.",
    status: "Lead optimization",
  },
  {
    id: "ut-sm-01",
    name: "UT-SM-01",
    modality: "small_molecule",
    target: "BDNF-TrkB Pathway",
    indication: "Rett Syndrome",
    phase: "discovery",
    progressPercent: 20,
    description:
      "Orally bioavailable small molecule enhancing MECP2 downstream signaling pathways for immediate symptomatic improvement.",
    mechanism:
      "BDNF-TrkB pathway enhancer promoting synaptic plasticity and neuronal function.",
    status: "Hit-to-lead stage",
  },
];

export const milestones = [
  {
    date: "2025 Q1",
    event: "Y Combinator W25 Batch",
    status: "completed" as const,
  },
  {
    date: "2025 Q2",
    event: "Preclinical proof-of-concept (CRISPR)",
    status: "completed" as const,
  },
  {
    date: "2025 Q3",
    event: "ASO lead candidate selection",
    status: "in_progress" as const,
  },
  {
    date: "2025 Q4",
    event: "Small molecule hit-to-lead completion",
    status: "upcoming" as const,
  },
  {
    date: "2026 Q1",
    event: "IND-enabling studies initiation (CRISPR)",
    status: "upcoming" as const,
  },
  {
    date: "2026 Q3",
    event: "Pre-IND meeting with FDA",
    status: "upcoming" as const,
  },
  {
    date: "2027 Q1",
    event: "Phase 1 clinical trial initiation",
    status: "upcoming" as const,
  },
];

export const phaseLabels: Record<string, string> = {
  discovery: "Discovery",
  preclinical: "Preclinical",
  ind_enabling: "IND-Enabling",
  phase_1: "Phase 1",
  phase_2: "Phase 2",
  phase_3: "Phase 3",
  approved: "Approved",
};
