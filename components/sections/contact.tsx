"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/data/site";

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  project: z.string().trim().min(3, "Tell me a little about your project."),
  message: z
    .string()
    .trim()
    .min(20, "Add a few more details (at least 20 characters)."),
});

type InquiryValues = z.infer<typeof inquirySchema>;

const fieldClassName =
  "shadcn-field min-h-12 rounded-xl px-4 text-sm placeholder:text-[var(--muted-ink)]";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { name: "", email: "", project: "", message: "" },
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      toast.success("Email copied to your clipboard.");
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Could not copy the contact email.", error);
      toast.error("Clipboard access failed. Please copy the email manually.");
    }
  };

  const onSubmit = (values: InquiryValues) => {
    const subject = encodeURIComponent(`Project inquiry from ${values.name}`);
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\nProject: ${values.project}\n\n${values.message}`,
    );
    window.open(
      `mailto:${site.email}?subject=${subject}&body=${body}`,
      "_self",
    );
    toast.success("Your email draft is ready to review.");
    reset();
  };

  return (
    <section id="contact" className="section-pad contact-section">
      <div className="site-shell">
        <div className="contact-heading">
          <p className="section-kicker">Have a good one?</p>
          <h2 className="section-title">
            Let&apos;s make <span className="text-gradient">something matter.</span>
          </h2>
          <p className="section-copy">
            Tell me what you&apos;re working on. We can start with a simple,
            no-pressure conversation.
          </p>
        </div>

        <div className="contact-grid mt-10">
          <div className="contact-info">
            <div className="contact-card">
              <span className="contact-icon">
                <Mail size={18} aria-hidden="true" />
              </span>
              <p className="contact-label">Drop me a line</p>
              <a className="contact-value" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <Button
                type="button"
                variant="outline"
                className="copy-email-button"
                onClick={copyEmail}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? "Copied" : "Copy email"}
              </Button>
            </div>
            <div className="contact-card contact-card-whatsapp">
              <span className="contact-icon">
                <MessageCircle size={18} aria-hidden="true" />
              </span>
              <p className="contact-label">Prefer a quick chat?</p>
              <p className="contact-value">Let&apos;s talk on WhatsApp.</p>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="button-secondary mt-4 w-full justify-center"
              >
                Message on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <a
              href={site.portfolioUrl}
              target="_blank"
              rel="noreferrer"
              className="portfolio-link"
            >
              Visit my existing portfolio
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="form-field">
                <span>Your name</span>
                <Input
                  autoComplete="name"
                  placeholder="What should I call you?"
                  className={fieldClassName}
                  aria-invalid={Boolean(errors.name)}
                  {...register("name")}
                />
                <span className="error-text" role="alert">
                  {errors.name?.message}
                </span>
              </label>
              <label className="form-field">
                <span>Email address</span>
                <Input
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  className={fieldClassName}
                  aria-invalid={Boolean(errors.email)}
                  {...register("email")}
                />
                <span className="error-text" role="alert">
                  {errors.email?.message}
                </span>
              </label>
            </div>
            <label className="form-field">
              <span>What are you building?</span>
              <Input
                placeholder="A new product, a redesign, a store..."
                className={fieldClassName}
                aria-invalid={Boolean(errors.project)}
                {...register("project")}
              />
              <span className="error-text" role="alert">
                {errors.project?.message}
              </span>
            </label>
            <label className="form-field">
              <span>A little more about it</span>
              <Textarea
                placeholder="The idea, the challenge, or where you are in the process..."
                className="shadcn-field min-h-32 resize-y rounded-xl px-4 py-3 text-sm placeholder:text-[var(--muted-ink)]"
                aria-invalid={Boolean(errors.message)}
                {...register("message")}
              />
              <span className="error-text" role="alert">
                {errors.message?.message}
              </span>
            </label>
            <div className="flex flex-col gap-3 border-t border-[var(--line)] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[340px] text-xs leading-5 text-[var(--muted-ink)]">
                Submitting opens your email app with a draft. Your message
                isn&apos;t sent to an unconfigured server.
              </p>
              <Button
                type="submit"
                className="button-primary h-auto min-h-12 rounded-full px-5 text-sm font-semibold"
                disabled={isSubmitting}
              >
                Send an inquiry <Send size={15} aria-hidden="true" />
              </Button>
            </div>
          </form>
        </div>
        <div className="contact-bottom-line">
          <span>Good things start with a conversation.</span>
          <ArrowDownRight size={17} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
