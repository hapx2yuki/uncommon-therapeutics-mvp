import type { Metadata } from "next";
import { Suspense } from "react";

import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Uncommon Therapeutics for partnership, investment, clinical trial, or media inquiries. We respond within 2 business days.",
  openGraph: {
    title: "Contact | Uncommon Therapeutics",
    description:
      "Reach out to discuss partnership, investment, or collaboration opportunities with Uncommon Therapeutics.",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageBreadcrumb items={[{ label: "Contact" }]} />

      <div className="mt-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
            Interested in partnering, investing, or learning more about our work?
            We would love to hear from you.
          </p>
        </div>

        <Suspense fallback={<div>Loading...</div>}>
          <ContactForm />
        </Suspense>
      </div>
    </div>
  );
}
