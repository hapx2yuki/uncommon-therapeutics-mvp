"use client";

import { motion } from "framer-motion";
import { Dna, TestTubeDiagonal, Atom } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { modalities } from "@/lib/data";

const iconMap = {
  Dna,
  TestTubeDiagonal,
  Atom,
};

const colorClasses = {
  crispr: "border-[var(--modality-crispr)]/30 hover:border-[var(--modality-crispr)]/60",
  aso: "border-[var(--modality-aso)]/30 hover:border-[var(--modality-aso)]/60",
  small_molecule:
    "border-[var(--modality-small-mol)]/30 hover:border-[var(--modality-small-mol)]/60",
};

const badgeStyles = {
  crispr: { backgroundColor: "var(--modality-crispr)", color: "white" },
  aso: { backgroundColor: "var(--modality-aso)", color: "white" },
  small_molecule: { backgroundColor: "var(--modality-small-mol)", color: "white" },
};

export function ModalitiesSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Three-Layer Polytherapy Approach
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We attack Rett Syndrome at every biological level: DNA, RNA, and
            protein signaling, for maximum therapeutic impact.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {modalities.map((modality, index) => {
            const Icon = iconMap[modality.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={modality.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  className={`h-full transition-colors ${colorClasses[modality.id]}`}
                >
                  <CardHeader>
                    <div className="mb-2 flex items-center justify-between">
                      <Tooltip>
                        <TooltipTrigger>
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
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{modality.name}</p>
                        </TooltipContent>
                      </Tooltip>
                      <Badge
                        style={badgeStyles[modality.id]}
                        className="text-xs"
                      >
                        {modality.shortName}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{modality.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {modality.description}
                    </p>
                    <ul className="mt-4 space-y-1">
                      {modality.advantages.slice(0, 3).map((advantage) => (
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
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
