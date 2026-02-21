import type { DiseaseInfo, FAQItem } from "@/lib/types";

export const rettSyndromeInfo: DiseaseInfo = {
  name: "Rett Syndrome",
  gene: "MECP2",
  prevalence: "~1 in 10,000 female births",
  approvedTherapies: "1 (trofinetide / Daybue - symptom management only)",
  description:
    "Rett Syndrome is a rare, severe neurological disorder caused by mutations in the MECP2 gene on the X chromosome. It primarily affects girls and is characterized by a period of normal early development followed by regression of acquired skills, including speech and purposeful hand movements. The condition leads to lifelong disability requiring constant care.",
  symptoms: [
    "Loss of purposeful hand skills",
    "Loss of spoken language",
    "Gait abnormalities",
    "Stereotypic hand movements",
    "Breathing irregularities",
    "Seizures",
    "Intellectual disability",
    "Scoliosis",
  ],
  currentTreatments:
    "Current treatments are primarily symptomatic and supportive. Trofinetide (Daybue), approved by the FDA in 2023, is the only approved treatment specifically for Rett Syndrome but addresses symptoms rather than the underlying genetic cause. There are no curative therapies available.",
  unmetNeed:
    "There is a critical unmet need for therapies that address the root cause of Rett Syndrome at the genetic level. A curative approach that restores MECP2 function could fundamentally change outcomes for patients, moving beyond symptom management to true disease modification.",
};

export const rettSyndromeFAQ: FAQItem[] = [
  {
    question: "What is Rett Syndrome?",
    answer:
      "Rett Syndrome is a rare genetic neurological disorder that primarily affects girls. It is caused by mutations in the MECP2 gene on the X chromosome. Children with Rett Syndrome typically develop normally for the first 6-18 months of life, then experience a regression period where they lose acquired skills such as speech and purposeful hand movements. The condition affects nearly every aspect of a child's life, including their ability to speak, walk, eat, and breathe.",
  },
  {
    question: "What causes Rett Syndrome?",
    answer:
      "Rett Syndrome is caused by mutations in the MECP2 (methyl CpG binding protein 2) gene located on the X chromosome. The MECP2 protein plays a critical role in brain development and function, acting as a master regulator of gene expression in neurons. When MECP2 is mutated, it disrupts the normal expression of thousands of genes essential for neuronal function, leading to the symptoms of Rett Syndrome. Most cases arise from spontaneous (de novo) mutations rather than being inherited.",
  },
  {
    question: "Why is there no cure for Rett Syndrome?",
    answer:
      "Despite significant research progress, curing Rett Syndrome has been challenging because it requires restoring MECP2 function in billions of neurons throughout the brain. Traditional gene therapy faces challenges including the need for precise dosing (too much MECP2 is also harmful) and difficulty delivering therapies across the blood-brain barrier. This is why Uncommon Therapeutics is pursuing a polytherapy approach that attacks the problem at multiple biological levels simultaneously.",
  },
  {
    question: "How does polytherapy differ from existing treatments?",
    answer:
      "Existing treatments for Rett Syndrome focus on managing individual symptoms rather than addressing the underlying genetic cause. Our polytherapy approach combines three complementary modalities: CRISPR gene editing to permanently correct the MECP2 mutation, ASO therapy to upregulate expression from the healthy allele, and small molecule drugs to enhance MECP2 downstream signaling. By addressing the disease at the DNA, RNA, and protein levels simultaneously, we aim to achieve true disease modification rather than symptomatic relief.",
  },
  {
    question: "How many people are affected by Rett Syndrome?",
    answer:
      "Rett Syndrome affects approximately 1 in 10,000 female births worldwide, with an estimated 350,000 patients globally. While it primarily affects girls (due to the MECP2 gene being on the X chromosome), rare cases can occur in boys, typically with more severe outcomes. Despite being classified as a rare disease, Rett Syndrome is one of the most common genetic causes of severe intellectual disability in females.",
  },
];
