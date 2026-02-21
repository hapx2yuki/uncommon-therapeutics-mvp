"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { newsUpdates } from "@/lib/data";

const categoryColors: Record<string, string> = {
  pipeline: "bg-[var(--modality-crispr)]/10 text-[var(--modality-crispr)]",
  funding: "bg-[var(--modality-aso)]/10 text-[var(--modality-aso)]",
  partnership: "bg-[var(--modality-small-mol)]/10 text-[var(--modality-small-mol)]",
  conference: "bg-primary/10 text-primary",
};

export function NewsSection() {
  const latestNews = newsUpdates.slice(0, 3);

  return (
    <section className="bg-muted/30 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Latest News
            </h2>
            <p className="mt-4 text-muted-foreground">
              Stay up to date with our latest developments and announcements.
            </p>
          </div>
          <Button variant="outline" asChild className="hidden sm:flex">
            <Link href="/news">
              All News
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {latestNews.map((news, index) => (
            <motion.div
              key={news.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="flex h-full flex-col">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="secondary"
                      className={categoryColors[news.category]}
                    >
                      {news.category.charAt(0).toUpperCase() +
                        news.category.slice(1)}
                    </Badge>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {new Date(news.publishedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <CardTitle className="line-clamp-2 text-lg">
                    {news.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="line-clamp-3 text-sm text-muted-foreground">
                    {news.excerpt}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/news/${news.slug}`}>
                      Read More
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Button variant="outline" asChild>
            <Link href="/news">
              All News
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
