import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { TeamGrid } from "@/components/about/team-dialog";
import { companyInfo, rettSyndromeFAQ } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Uncommon Therapeutics, our mission to cure Rett Syndrome, our team, and our innovative polytherapy approach. YC W25.",
  openGraph: {
    title: "About | Uncommon Therapeutics",
    description:
      "Uncommon Therapeutics (YC W25) is on a mission to develop the first curative therapy for Rett Syndrome.",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageBreadcrumb items={[{ label: "About" }]} />

      <div className="mt-8 space-y-12">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            About Uncommon Therapeutics
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            We are a Y Combinator-backed biotech company developing the first
            curative therapy for Rett Syndrome through an innovative polytherapy
            approach.
          </p>
        </div>

        {/* Mission Card */}
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle>Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">{companyInfo.mission}</p>
            <div className="rounded-lg border bg-background p-4">
              <p className="text-sm font-semibold text-primary">Our Vision</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {companyInfo.vision}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Team */}
        <div>
          <h2 className="mb-6 text-2xl font-bold">Our Team</h2>
          <TeamGrid />
        </div>

        {/* Rett Syndrome FAQ */}
        <div>
          <h2 className="mb-6 text-2xl font-bold">
            Understanding Rett Syndrome
          </h2>
          <Card>
            <CardContent className="pt-6">
              <Accordion type="single" collapsible className="w-full">
                {rettSyndromeFAQ.map((item, index) => (
                  <AccordionItem key={index} value={`faq-${index}`}>
                    <AccordionTrigger className="text-left">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>

        {/* Company Overview Table */}
        <Card>
          <CardHeader>
            <CardTitle>Company Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Company</TableCell>
                  <TableCell>{companyInfo.name}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Founded</TableCell>
                  <TableCell>{companyInfo.founded}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Headquarters</TableCell>
                  <TableCell>{companyInfo.location}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Accelerator</TableCell>
                  <TableCell>{companyInfo.accelerator}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Focus</TableCell>
                  <TableCell>{companyInfo.focus}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center">
          <Button size="lg" asChild>
            <Link href="/contact">
              Get In Touch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
