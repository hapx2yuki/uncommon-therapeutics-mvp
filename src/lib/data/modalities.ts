import type { Modality } from "@/lib/types";

export const modalities: Modality[] = [
  {
    id: "crispr",
    name: "CRISPR Gene Editing",
    shortName: "CRISPR",
    description:
      "Precision gene editing to correct MECP2 mutations at the DNA level, addressing the root genetic cause of Rett Syndrome.",
    mechanism:
      "Our CRISPR-based approach utilizes an optimized guide RNA and Cas9 variant to target and correct pathogenic MECP2 mutations. By restoring proper MECP2 protein expression, this modality addresses the fundamental genetic defect underlying Rett Syndrome.",
    advantages: [
      "Permanent genetic correction at the DNA level",
      "Single-treatment potential for lasting therapeutic effect",
      "Highly specific targeting of MECP2 locus",
      "Addresses root cause rather than symptoms",
    ],
    colorVar: "var(--modality-crispr)",
    icon: "Dna",
    detailedDescription:
      "CRISPR (Clustered Regularly Interspaced Short Palindromic Repeats) gene editing represents the most direct approach to curing Rett Syndrome. Our proprietary CRISPR system has been optimized for neuronal delivery and precision editing of the MECP2 gene on the X chromosome. Unlike traditional gene therapy approaches that add a functional copy of the gene, our CRISPR approach corrects the endogenous mutation, preserving natural regulatory elements and expression patterns.",
    comparisonData: [
      {
        feature: "Approach",
        ours: "Endogenous gene correction",
        traditional: "Gene addition / replacement",
      },
      {
        feature: "Duration of Effect",
        ours: "Permanent (single treatment)",
        traditional: "May require re-dosing",
      },
      {
        feature: "Expression Control",
        ours: "Natural regulatory elements preserved",
        traditional: "Artificial promoter-driven",
      },
      {
        feature: "Off-target Risk",
        ours: "Minimized with optimized guide RNA",
        traditional: "Random integration risk",
      },
    ],
    faq: [
      {
        question: "How does CRISPR correct the MECP2 mutation?",
        answer:
          "Our CRISPR system uses a specially designed guide RNA to direct the Cas9 protein to the exact location of the MECP2 mutation. The cell's natural DNA repair mechanisms then correct the mutation using a provided template, restoring the normal MECP2 gene sequence.",
      },
      {
        question: "What is the delivery mechanism for neuronal cells?",
        answer:
          "We utilize an AAV-based delivery system optimized for crossing the blood-brain barrier and transducing neuronal cells. Our proprietary capsid variant achieves enhanced neuronal tropism while minimizing immunogenic responses.",
      },
      {
        question: "How do you address X-chromosome inactivation?",
        answer:
          "In females with Rett Syndrome, random X-inactivation means approximately 50% of cells express the mutant MECP2. Our approach targets cells expressing the mutant allele, and even partial correction of the neuronal population has shown significant functional improvement in preclinical models.",
      },
    ],
  },
  {
    id: "aso",
    name: "Antisense Oligonucleotide (ASO)",
    shortName: "ASO",
    description:
      "RNA-targeting therapy to modulate MECP2 expression and compensate for loss-of-function mutations through RNA-level intervention.",
    mechanism:
      "Our ASO platform targets specific RNA sequences to upregulate MECP2 expression from the functional allele. By enhancing expression of the wild-type MECP2 protein, this modality provides a complementary therapeutic approach alongside gene editing.",
    advantages: [
      "Reversible and dose-adjustable therapy",
      "Well-established safety profile in CNS delivery",
      "Complements CRISPR gene editing approach",
      "Rapid onset of therapeutic effect",
    ],
    colorVar: "var(--modality-aso)",
    icon: "TestTubeDiagonal",
    detailedDescription:
      "Antisense Oligonucleotides (ASOs) are short, synthetic nucleic acid sequences that bind to specific RNA targets through Watson-Crick base pairing. Our ASO program for Rett Syndrome focuses on upregulating MECP2 expression from the wild-type allele on the inactive X chromosome. This approach leverages the proven CNS delivery and safety profile of intrathecal ASO administration, building on the success of approved ASO therapies for other neurological conditions.",
    comparisonData: [
      {
        feature: "Approach",
        ours: "MECP2 upregulation from wild-type allele",
        traditional: "Symptom management only",
      },
      {
        feature: "Delivery",
        ours: "Intrathecal (direct CNS delivery)",
        traditional: "Oral / systemic",
      },
      {
        feature: "Specificity",
        ours: "Sequence-specific RNA targeting",
        traditional: "Broad mechanism of action",
      },
      {
        feature: "Adjustability",
        ours: "Dose-titratable and reversible",
        traditional: "Fixed effect profile",
      },
    ],
    faq: [
      {
        question: "How does the ASO upregulate MECP2 expression?",
        answer:
          "Our ASO targets regulatory sequences that normally suppress MECP2 expression from the inactive X chromosome. By blocking these silencing mechanisms, the ASO allows the wild-type MECP2 allele to be expressed, effectively compensating for the mutant allele.",
      },
      {
        question: "What is the dosing schedule?",
        answer:
          "Based on preclinical data, we anticipate a quarterly intrathecal dosing schedule. The ASO demonstrates sustained CNS exposure with a favorable pharmacokinetic profile, allowing for convenient dosing intervals.",
      },
      {
        question: "Why combine ASO with CRISPR?",
        answer:
          "The ASO provides a rapid-onset, reversible therapeutic effect that complements the permanent correction achieved by CRISPR. In our polytherapy model, ASO therapy can bridge the gap while CRISPR editing takes full effect, and provides an additional layer of MECP2 restoration.",
      },
    ],
  },
  {
    id: "small_molecule",
    name: "Small Molecule Drug",
    shortName: "Small Molecule",
    description:
      "Targeted small molecule compounds to enhance MECP2 pathway activity and provide symptomatic relief while genetic therapies take effect.",
    mechanism:
      "Our small molecule program identifies and develops compounds that enhance downstream MECP2 signaling pathways. These molecules work synergistically with our genetic therapies to maximize therapeutic benefit and provide immediate symptomatic improvement.",
    advantages: [
      "Oral bioavailability for patient convenience",
      "Immediate symptomatic relief",
      "Synergistic with genetic therapies",
      "Well-understood pharmacology and manufacturing",
    ],
    colorVar: "var(--modality-small-mol)",
    icon: "Atom",
    detailedDescription:
      "Small molecule drugs offer a critical third pillar in our polytherapy approach. Through high-throughput screening and rational drug design, we have identified lead compounds that enhance MECP2 downstream signaling pathways, including BDNF-TrkB signaling and synaptic plasticity pathways. These orally bioavailable compounds provide immediate symptomatic benefit while our genetic therapies (CRISPR and ASO) work to restore MECP2 expression at the molecular level.",
    comparisonData: [
      {
        feature: "Approach",
        ours: "MECP2 pathway enhancement + polytherapy",
        traditional: "Single-target symptom management",
      },
      {
        feature: "Administration",
        ours: "Oral (patient-friendly)",
        traditional: "Variable routes",
      },
      {
        feature: "Onset",
        ours: "Rapid symptomatic improvement",
        traditional: "Variable onset times",
      },
      {
        feature: "Integration",
        ours: "Designed for polytherapy synergy",
        traditional: "Standalone therapy",
      },
    ],
    faq: [
      {
        question: "What pathways does the small molecule target?",
        answer:
          "Our lead compound enhances BDNF-TrkB signaling, a key downstream effector of MECP2 function. By boosting this pathway, the molecule promotes synaptic plasticity, neuronal survival, and circuit function even in cells where MECP2 expression has not yet been restored.",
      },
      {
        question: "How does it synergize with CRISPR and ASO?",
        answer:
          "The small molecule provides immediate functional improvement by enhancing MECP2 downstream pathways, while CRISPR and ASO work to restore MECP2 protein expression. This three-layer approach ensures therapeutic coverage at every level: gene, RNA, and protein signaling.",
      },
      {
        question: "What is the safety profile?",
        answer:
          "Our lead compound has demonstrated a favorable safety and tolerability profile in preclinical studies, with no significant off-target effects. The compound is highly selective for its target pathway, minimizing the risk of adverse effects.",
      },
    ],
  },
];
