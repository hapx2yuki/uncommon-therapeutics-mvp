"use client";

import { Dna, TestTubeDiagonal, Atom } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { modalities } from "@/lib/data";

const iconMap = {
  Dna,
  TestTubeDiagonal,
  Atom,
};

export function ScienceTabs() {
  return (
    <Tabs defaultValue="crispr" className="w-full">
      <TabsList className="mb-8 grid w-full grid-cols-3">
        <TabsTrigger value="crispr" className="gap-2">
          <Dna className="h-4 w-4" />
          <span className="hidden sm:inline">CRISPR</span>
        </TabsTrigger>
        <TabsTrigger value="aso" className="gap-2">
          <TestTubeDiagonal className="h-4 w-4" />
          <span className="hidden sm:inline">ASO</span>
        </TabsTrigger>
        <TabsTrigger value="small_molecule" className="gap-2">
          <Atom className="h-4 w-4" />
          <span className="hidden sm:inline">Small Molecule</span>
        </TabsTrigger>
      </TabsList>

      {modalities.map((modality) => {
        const Icon = iconMap[modality.icon as keyof typeof iconMap];
        return (
          <TabsContent key={modality.id} value={modality.id} className="space-y-8">
            {/* Mechanism Card */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: `color-mix(in oklch, ${modality.colorVar} 15%, transparent)`,
                    }}
                  >
                    <Icon
                      className="h-5 w-5"
                      style={{ color: modality.colorVar }}
                    />
                  </div>
                  <div>
                    <CardTitle>{modality.name}</CardTitle>
                    <Badge
                      variant="outline"
                      className="mt-1"
                      style={{ borderColor: modality.colorVar, color: modality.colorVar }}
                    >
                      {modality.shortName}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  {modality.detailedDescription}
                </p>
                <div>
                  <h4 className="mb-2 font-semibold">Key Advantages</h4>
                  <ul className="space-y-2">
                    {modality.advantages.map((advantage) => (
                      <li
                        key={advantage}
                        className="flex items-start gap-2 text-sm"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full"
                          style={{ backgroundColor: modality.colorVar }}
                        />
                        {advantage}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Comparison Table */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Comparative Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Feature</TableHead>
                      <TableHead>Our Approach</TableHead>
                      <TableHead>Traditional</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {modality.comparisonData.map((row) => (
                      <TableRow key={row.feature}>
                        <TableCell className="font-medium">
                          {row.feature}
                        </TableCell>
                        <TableCell>{row.ours}</TableCell>
                        <TableCell className="text-muted-foreground">
                          {row.traditional}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* FAQ Accordion */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {modality.faq.map((item, index) => (
                    <AccordionItem
                      key={index}
                      value={`${modality.id}-faq-${index}`}
                    >
                      <AccordionTrigger className="text-left text-sm">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm text-muted-foreground">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
