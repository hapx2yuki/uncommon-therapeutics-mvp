import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = contactFormSchema.parse(body);

    const resendApiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL || "contact@uncommon-tx.com";

    if (resendApiKey) {
      const { Resend } = await import("resend");
      const resend = new Resend(resendApiKey);

      const inquiryTypeLabels: Record<string, string> = {
        partnership: "Partnership Inquiry",
        investment: "Investment Inquiry",
        clinical_trial: "Clinical Trial Inquiry",
        media: "Media Inquiry",
        general: "General Inquiry",
      };

      await resend.emails.send({
        from: "Uncommon Therapeutics <noreply@uncommon-tx.com>",
        to: [contactEmail],
        subject: `[${inquiryTypeLabels[validatedData.type]}] from ${validatedData.name}`,
        html: `
          <h2>${inquiryTypeLabels[validatedData.type]}</h2>
          <p><strong>Name:</strong> ${validatedData.name}</p>
          <p><strong>Email:</strong> ${validatedData.email}</p>
          ${validatedData.organization ? `<p><strong>Organization:</strong> ${validatedData.organization}</p>` : ""}
          ${validatedData.title ? `<p><strong>Title:</strong> ${validatedData.title}</p>` : ""}
          <p><strong>Message:</strong></p>
          <p>${validatedData.message.replace(/\n/g, "<br>")}</p>
        `,
      });
    } else {
      // Demo mode: log to console when Resend API key is not configured
      console.log("[Demo Mode] Contact form submission:", validatedData);
    }

    return NextResponse.json(
      { success: true, message: "Your inquiry has been submitted successfully." },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json(
        { success: false, message: "Validation error. Please check your input." },
        { status: 400 }
      );
    }

    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, message: "An error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
