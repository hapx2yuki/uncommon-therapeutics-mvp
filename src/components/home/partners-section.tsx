"use client";

import { motion } from "framer-motion";

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { partnerships } from "@/lib/data";

export function PartnersSection() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Backed by
          </p>
        </div>

        <ScrollArea className="w-full">
          <div className="flex items-center justify-center gap-12 px-4 py-4">
            {partnerships.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center gap-2"
              >
                <div className="flex h-16 items-center justify-center rounded-lg border bg-card px-8 py-4">
                  <span className="text-lg font-bold text-foreground/80">
                    {partner.logoText}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {partner.type}
                </span>
              </motion.div>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
    </section>
  );
}
