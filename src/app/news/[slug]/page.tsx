import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, ArrowRight, User, Linkedin, Twitter } from "lucide-react";

import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { newsUpdates } from "@/lib/data";

const categoryColors: Record<string, string> = {
  pipeline: "bg-[var(--modality-crispr)]/10 text-[var(--modality-crispr)]",
  funding: "bg-[var(--modality-aso)]/10 text-[var(--modality-aso)]",
  partnership:
    "bg-[var(--modality-small-mol)]/10 text-[var(--modality-small-mol)]",
  conference: "bg-primary/10 text-primary",
};

export function generateStaticParams() {
  return newsUpdates.map((news) => ({
    slug: news.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const news = newsUpdates.find((n) => n.slug === slug);
    if (!news) return { title: "Not Found" };

    return {
      title: news.title,
      description: news.excerpt,
      openGraph: {
        title: `${news.title} | Uncommon Therapeutics`,
        description: news.excerpt,
        type: "article",
        publishedTime: news.publishedAt,
      },
    };
  });
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const news = newsUpdates.find((n) => n.slug === slug);

  if (!news) {
    notFound();
  }

  const relatedNews = newsUpdates
    .filter((n) => n.slug !== slug)
    .slice(0, 2);

  const shareUrl = `https://uncommon-tx.com/news/${slug}`;
  const shareText = encodeURIComponent(news.title);

  // Simple markdown-like rendering for the content
  const renderContent = (content: string) => {
    return content.split("\n\n").map((block, index) => {
      if (block.startsWith("## ")) {
        return (
          <h2
            key={index}
            className="mb-4 mt-8 text-xl font-bold tracking-tight"
          >
            {block.replace("## ", "")}
          </h2>
        );
      }
      if (block.startsWith("- **")) {
        const items = block.split("\n").filter(Boolean);
        return (
          <ul key={index} className="my-4 space-y-2">
            {items.map((item, i) => {
              const cleaned = item.replace(/^- /, "");
              const parts = cleaned.split("**");
              return (
                <li key={i} className="flex items-start gap-2 text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                  <span>
                    {parts.map((part, j) =>
                      j % 2 === 1 ? (
                        <strong key={j} className="text-foreground">
                          {part}
                        </strong>
                      ) : (
                        <span key={j}>{part}</span>
                      )
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        );
      }
      return (
        <p key={index} className="mb-4 text-muted-foreground leading-relaxed">
          {block}
        </p>
      );
    });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <PageBreadcrumb
        items={[
          { label: "News", href: "/news" },
          { label: news.title },
        ]}
      />

      <article className="mt-8">
        {/* Header */}
        <div className="space-y-4">
          <Badge
            variant="secondary"
            className={categoryColors[news.category]}
          >
            {news.category.charAt(0).toUpperCase() + news.category.slice(1)}
          </Badge>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {news.title}
          </h1>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary/10 text-xs text-primary">
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">{news.author.name}</p>
                <p className="text-xs text-muted-foreground">
                  {news.author.role}
                </p>
              </div>
            </div>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              {new Date(news.publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          {/* Share buttons */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Share:</span>
            <Button variant="outline" size="icon" className="h-8 w-8" asChild>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on LinkedIn"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
            </Button>
            <Button variant="outline" size="icon" className="h-8 w-8" asChild>
              <a
                href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
              >
                <Twitter className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Content */}
        <div className="prose-custom">{renderContent(news.content)}</div>

        <Separator className="my-8" />

        {/* Related Articles */}
        {relatedNews.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Related Articles</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {relatedNews.map((related) => (
                <Card key={related.slug}>
                  <CardHeader>
                    <Badge
                      variant="secondary"
                      className={categoryColors[related.category]}
                    >
                      {related.category.charAt(0).toUpperCase() +
                        related.category.slice(1)}
                    </Badge>
                    <CardTitle className="line-clamp-2 text-lg">
                      {related.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="line-clamp-2 text-sm text-muted-foreground">
                      {related.excerpt}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/news/${related.slug}`}>
                        Read More
                        <ArrowRight className="ml-1 h-3 w-3" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
