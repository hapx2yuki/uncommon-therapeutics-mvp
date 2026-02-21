import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = newsletterSchema.parse(body);

    const resendApiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL || "contact@uncommon-tx.com";

    if (resendApiKey) {
      const { Resend } = await import("resend");
      const resend = new Resend(resendApiKey);

      await resend.emails.send({
        from: "Uncommon Therapeutics <noreply@uncommon-tx.com>",
        to: [contactEmail],
        subject: `[Newsletter Signup] ${validatedData.email}`,
        html: `
          <h2>New Newsletter Subscription</h2>
          <p><strong>Email:</strong> ${validatedData.email}</p>
          <p>This person has subscribed to the Uncommon Therapeutics newsletter.</p>
        `,
      });
    } else {
      console.log("[Demo Mode] Newsletter signup:", validatedData.email);
    }

    return NextResponse.json(
      { success: true, message: "Thank you for subscribing to our newsletter." },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    console.error("Newsletter signup error:", error);
    return NextResponse.json(
      { success: false, message: "An error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
