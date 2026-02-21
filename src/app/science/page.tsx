import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScienceTabs } from "@/components/science/science-tabs";

export const metadata: Metadata = {
  title: "Science",
  description:
    "Learn about Uncommon Therapeutics' three-layer polytherapy approach combining CRISPR gene editing, ASO, and small molecule drugs to cure Rett Syndrome.",
  openGraph: {
    title: "Science | Uncommon Therapeutics",
    description:
      "Our innovative polytherapy approach combines CRISPR, ASO, and small molecule drugs to target Rett Syndrome at every biological level.",
  },
};

export default function SciencePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageBreadcrumb items={[{ label: "Science" }]} />

      <div className="mt-8 space-y-12">
        {/* Polytherapy Overview */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Our Science
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            Uncommon Therapeutics is pioneering a three-layer polytherapy
            approach to cure Rett Syndrome, targeting the disease at the DNA,
            RNA, and protein signaling levels simultaneously.
          </p>
        </div>

        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle>Why Polytherapy?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Rett Syndrome is caused by mutations in the MECP2 gene, which
              serves as a master regulator of thousands of genes in the brain.
              Single-modality approaches face inherent limitations in addressing
              such a complex genetic disorder. Our polytherapy model combines
              three complementary therapeutic modalities to maximize the chance
              of a curative outcome.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border bg-background p-4">
                <p className="font-semibold" style={{ color: "var(--modality-crispr)" }}>
                  Layer 1: DNA
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  CRISPR gene editing corrects MECP2 mutations permanently
                </p>
              </div>
              <div className="rounded-lg border bg-background p-4">
                <p className="font-semibold" style={{ color: "var(--modality-aso)" }}>
                  Layer 2: RNA
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  ASO upregulates MECP2 from the healthy allele
                </p>
              </div>
              <div className="rounded-lg border bg-background p-4">
                <p className="font-semibold" style={{ color: "var(--modality-small-mol)" }}>
                  Layer 3: Protein
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Small molecule enhances downstream MECP2 signaling
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Science Tabs */}
        <ScienceTabs />

        {/* CTA */}
        <div className="text-center">
          <Button size="lg" asChild>
            <Link href="/contact?type=partnership">
              Scientific Collaboration
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
