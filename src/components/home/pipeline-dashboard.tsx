"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { pipelineCandidates, phaseLabels } from "@/lib/data";

const modalityLabels = {
  crispr: "CRISPR",
  aso: "ASO",
  small_molecule: "Small Molecule",
};

const badgeStyles = {
  crispr: { backgroundColor: "var(--modality-crispr)", color: "white" },
  aso: { backgroundColor: "var(--modality-aso)", color: "white" },
  small_molecule: { backgroundColor: "var(--modality-small-mol)", color: "white" },
};

const progressColors = {
  crispr: "[&>[data-slot=indicator]]:bg-[var(--modality-crispr)]",
  aso: "[&>[data-slot=indicator]]:bg-[var(--modality-aso)]",
  small_molecule: "[&>[data-slot=indicator]]:bg-[var(--modality-small-mol)]",
};

export function PipelineDashboard() {
  return (
    <section className="bg-muted/30 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Pipeline Dashboard
            </h2>
            <p className="mt-4 text-muted-foreground">
              Three complementary therapeutic candidates targeting Rett Syndrome.
            </p>
          </div>
          <Button variant="outline" asChild className="hidden sm:flex">
            <Link href="/pipeline">
              View Full Pipeline
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {pipelineCandidates.map((candidate, index) => (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge style={badgeStyles[candidate.modality]}>
                      {modalityLabels[candidate.modality]}
                    </Badge>
                    <Badge variant="outline">
                      {phaseLabels[candidate.phase]}
                    </Badge>
                  </div>
                  <CardTitle className="mt-2 font-mono text-lg">
                    {candidate.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm text-muted-foreground">
                    {candidate.target} &mdash; {candidate.indication}
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">
                        {candidate.progressPercent}%
                      </span>
                    </div>
                    <Progress
                      value={candidate.progressPercent}
                      className={progressColors[candidate.modality]}
                    />
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {candidate.status}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Button variant="outline" asChild>
            <Link href="/pipeline">
              View Full Pipeline
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
