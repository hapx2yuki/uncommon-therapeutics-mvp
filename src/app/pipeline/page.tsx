import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Users, Dna as DnaIcon, Pill } from "lucide-react";

import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  pipelineCandidates,
  milestones,
  phaseLabels,
  rettSyndromeInfo,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Pipeline",
  description:
    "Explore Uncommon Therapeutics' therapeutic pipeline of three complementary candidates targeting Rett Syndrome through CRISPR, ASO, and small molecule approaches.",
  openGraph: {
    title: "Pipeline | Uncommon Therapeutics",
    description:
      "Three therapeutic candidates targeting Rett Syndrome: CRISPR gene editing, ASO therapy, and small molecule drug.",
  },
};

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

const milestoneStatusStyles = {
  completed: "bg-[var(--modality-aso)]/10 text-[var(--modality-aso)]",
  in_progress: "bg-[var(--modality-crispr)]/10 text-[var(--modality-crispr)]",
  upcoming: "bg-muted text-muted-foreground",
};

export default function PipelinePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageBreadcrumb items={[{ label: "Pipeline" }]} />

      <div className="mt-8 space-y-12">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Therapeutic Pipeline
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            Three complementary therapeutic candidates designed to work together
            as a curative polytherapy for Rett Syndrome.
          </p>
        </div>

        {/* Disease Banner */}
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Target Disease: {rettSyndromeInfo.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-muted-foreground">
              {rettSyndromeInfo.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <Tooltip>
                <TooltipTrigger>
                  <Badge variant="secondary" className="gap-1.5 px-3 py-1.5">
                    <Users className="h-3.5 w-3.5" />
                    {rettSyndromeInfo.prevalence}
                  </Badge>
                </TooltipTrigger>
                <TooltipContent>Prevalence</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger>
                  <Badge variant="secondary" className="gap-1.5 px-3 py-1.5">
                    <DnaIcon className="h-3.5 w-3.5" />
                    {rettSyndromeInfo.gene} Gene
                  </Badge>
                </TooltipTrigger>
                <TooltipContent>Causative Gene</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger>
                  <Badge variant="secondary" className="gap-1.5 px-3 py-1.5">
                    <Pill className="h-3.5 w-3.5" />
                    {rettSyndromeInfo.approvedTherapies}
                  </Badge>
                </TooltipTrigger>
                <TooltipContent>Currently Approved Therapies</TooltipContent>
              </Tooltip>
            </div>
          </CardContent>
        </Card>

        {/* Pipeline Candidates */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Pipeline Candidates</h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {pipelineCandidates.map((candidate) => (
              <Card key={candidate.id} className="flex flex-col">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge style={badgeStyles[candidate.modality]}>
                      {modalityLabels[candidate.modality]}
                    </Badge>
                    <Tooltip>
                      <TooltipTrigger>
                        <Badge variant="outline">
                          {phaseLabels[candidate.phase]}
                        </Badge>
                      </TooltipTrigger>
                      <TooltipContent>
                        Current development phase
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <CardTitle className="mt-2 font-mono text-lg">
                    {candidate.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <p className="mb-2 text-sm font-medium">
                    Target: {candidate.target}
                  </p>
                  <p className="mb-4 flex-1 text-sm text-muted-foreground">
                    {candidate.description}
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
                    <p className="text-xs text-muted-foreground">
                      {candidate.status}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Milestones Table */}
        <Card>
          <CardHeader>
            <CardTitle>Development Milestones</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Timeline</TableHead>
                  <TableHead>Milestone</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {milestones.map((milestone, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-mono text-sm">
                      {milestone.date}
                    </TableCell>
                    <TableCell>{milestone.event}</TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className={milestoneStatusStyles[milestone.status]}
                      >
                        {milestone.status === "completed"
                          ? "Completed"
                          : milestone.status === "in_progress"
                            ? "In Progress"
                            : "Upcoming"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Dual CTA */}
        <div className="flex flex-col items-center justify-center gap-4 py-8 sm:flex-row">
          <Button size="lg" asChild>
            <Link href="/contact?type=partnership">
              Partnership Inquiry
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/contact?type=investment">
              Investment Inquiry
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
