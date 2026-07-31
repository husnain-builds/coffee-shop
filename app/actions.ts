"use server";

import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80),
  email: z.string().trim().email("Enter a valid email address.").max(160),
  topic: z.enum(["general", "events", "wholesale", "careers"]),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more so we can help.")
    .max(2000, "Please keep your message under 2,000 characters."),
  website: z.string().optional(),
});

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<"name" | "email" | "topic" | "message", string[]>>;
};

export async function sendContactMessage(
  _previousState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const result = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    topic: formData.get("topic"),
    message: formData.get("message"),
    website: formData.get("website"),
  });

  if (!result.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors: result.error.flatten().fieldErrors,
    };
  }

  if (result.data.website) {
    return {
      status: "success",
      message: "Thanks — we’ll be in touch within two business days.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error("Contact form delivery failed: RESEND_API_KEY is not set.");
    return {
      status: "error",
      message:
        "Email delivery is temporarily unavailable. Please email hello@brewlab.coffee.",
    };
  }

  const resend = new Resend(apiKey);
  const to = process.env.CONTACT_TO_EMAIL ?? "hello@brewlab.coffee";
  const from =
    process.env.CONTACT_FROM_EMAIL ?? "Brew Lab <onboarding@resend.dev>";
  const { name, email, topic, message } = result.data;

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Brew Lab inquiry: ${topic}`,
      text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
    });

    if (error) {
      console.error("Contact form delivery failed:", error);
      return {
        status: "error",
        message:
          "We couldn’t send that message. Please try again or email us directly.",
      };
    }
  } catch (error) {
    console.error("Contact form delivery failed:", error);
    return {
      status: "error",
      message:
        "We couldn’t send that message. Please try again or email us directly.",
    };
  }

  return {
    status: "success",
    message: "Thanks — we’ll be in touch within two business days.",
  };
}
