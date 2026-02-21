"use client";

import * as React from "react";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import type { NewsUpdate, NewsCategory } from "@/lib/types";

const categories = [
  { value: "all", label: "All" },
  { value: "pipeline", label: "Pipeline" },
  { value: "funding", label: "Funding" },
  { value: "partnership", label: "Partnership" },
  { value: "conference", label: "Conference" },
];

const categoryColors: Record<string, string> = {
  pipeline: "bg-[var(--modality-crispr)]/10 text-[var(--modality-crispr)]",
  funding: "bg-[var(--modality-aso)]/10 text-[var(--modality-aso)]",
  partnership: "bg-[var(--modality-small-mol)]/10 text-[var(--modality-small-mol)]",
  conference: "bg-primary/10 text-primary",
};

const ITEMS_PER_PAGE = 6;

interface NewsFilterProps {
  news: NewsUpdate[];
}

export function NewsFilter({ news }: NewsFilterProps) {
  const [filter, setFilter] = React.useState<string>("all");
  const [page, setPage] = React.useState(1);

  const filteredNews =
    filter === "all"
      ? news
      : news.filter((n) => n.category === (filter as NewsCategory));

  const totalPages = Math.ceil(filteredNews.length / ITEMS_PER_PAGE);
  const paginatedNews = filteredNews.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div className="space-y-8">
      <ToggleGroup
        type="single"
        value={filter}
        onValueChange={(value) => {
          if (value) {
            setFilter(value);
            setPage(1);
          }
        }}
        className="flex-wrap justify-start"
      >
        {categories.map((cat) => (
          <ToggleGroupItem key={cat.value} value={cat.value} className="text-sm">
            {cat.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {paginatedNews.map((news) => (
          <Card key={news.slug} className="flex flex-col">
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
        ))}
      </div>

      {filteredNews.length === 0 && (
        <div className="py-12 text-center text-muted-foreground">
          No news articles found for this category.
        </div>
      )}

      {totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className={page === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
            {Array.from({ length: totalPages }, (_, i) => (
              <PaginationItem key={i + 1}>
                <PaginationLink
                  onClick={() => setPage(i + 1)}
                  isActive={page === i + 1}
                  className="cursor-pointer"
                >
                  {i + 1}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className={page === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
}
