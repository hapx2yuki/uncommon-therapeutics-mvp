import type { TeamMember, CompanyInfo } from "@/lib/types";

export const teamMembers: TeamMember[] = [
  {
    id: "founder-ceo",
    name: "Research Team Lead",
    role: "Co-Founder & CEO",
    bio: "Leading Uncommon Therapeutics' mission to develop curative polytherapy for Rett Syndrome. Background in molecular biology and drug development.",
    detailedBio:
      "With a deep commitment to transforming the treatment landscape for Rett Syndrome, our CEO brings expertise in molecular biology, gene therapy development, and biotech entrepreneurship. Their vision of combining multiple therapeutic modalities into a synergistic polytherapy platform has driven Uncommon Therapeutics from concept to a Y Combinator-backed company. They lead the company's strategic direction and scientific vision, working closely with world-class advisors in neuroscience and rare disease drug development.",
    expertise: [
      "Molecular Biology",
      "Gene Therapy",
      "Drug Development",
      "Biotech Strategy",
    ],
  },
  {
    id: "cofounder-cso",
    name: "Science Team Lead",
    role: "Co-Founder & CSO",
    bio: "Driving the scientific strategy behind our three-modality polytherapy approach. Expert in CRISPR gene editing and antisense therapeutics.",
    detailedBio:
      "Our Chief Scientific Officer is a recognized expert in genetic medicine, with extensive experience in CRISPR-based therapeutics and antisense oligonucleotide development. They oversee all preclinical research and development programs at Uncommon Therapeutics, ensuring scientific rigor and innovation across our three therapeutic modalities. Their research has contributed to advancing the understanding of MECP2 biology and developing novel approaches to treating Rett Syndrome.",
    expertise: [
      "CRISPR Gene Editing",
      "Antisense Therapeutics",
      "Neuroscience",
      "Preclinical Development",
    ],
  },
];

export const companyInfo: CompanyInfo = {
  name: "Uncommon Therapeutics",
  founded: "2024",
  location: "San Francisco, CA",
  accelerator: "Y Combinator (W25)",
  mission:
    "To develop the first curative therapy for Rett Syndrome through an innovative polytherapy approach combining CRISPR gene editing, antisense oligonucleotides, and small molecule drugs.",
  vision:
    "A world where Rett Syndrome is curable, not just manageable. We believe that by attacking the disease at every biological level simultaneously, we can achieve what single-modality approaches cannot.",
  focus:
    "Rett Syndrome — a severe neurological disorder caused by mutations in the MECP2 gene, affecting approximately 1 in 10,000 girls worldwide.",
};
