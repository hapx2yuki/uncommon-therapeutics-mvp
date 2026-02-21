import type { Metadata } from "next";

import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { NewsFilter } from "@/components/news/news-filter";
import { newsUpdates } from "@/lib/data";

export const metadata: Metadata = {
  title: "News",
  description:
    "Latest news and updates from Uncommon Therapeutics, including pipeline progress, funding announcements, and conference presentations.",
  openGraph: {
    title: "News | Uncommon Therapeutics",
    description:
      "Stay updated with the latest developments from Uncommon Therapeutics' mission to cure Rett Syndrome.",
  },
};

export default function NewsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageBreadcrumb items={[{ label: "News" }]} />

      <div className="mt-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            News & Updates
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            Follow our journey in developing curative polytherapy for Rett
            Syndrome.
          </p>
        </div>

        <NewsFilter news={newsUpdates} />
      </div>
    </div>
  );
}
