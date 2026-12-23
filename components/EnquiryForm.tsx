"use client";

import { useState } from "react";
import { waLink } from "@/lib/site";
import { Icon } from "./Icon";

type Props = {
  type: "contact" | "training";
  interestLabel: string;
  interestOptions: string[];
  defaultInterest?: string;
  messagePlaceholder?: string;
};

export function EnquiryForm({ type, interestLabel, interestOptions, defaultInterest, messagePlaceholder }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [data, setData] = useState({
    name: "", phone: "", email: "", interest: defaultInterest || "", message: "", website: "",
  });

  const set = (k: keyof typeof data) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  const waText = () =>
    [
      type === "training" ? "Hello TimeDrive, I'd like to enquire about your training programmes." : "Hello TimeDrive, I'd like to make an enquiry.",
      data.interest && `${interestLabel}: ${data.interest}`,
      data.name && `Name: ${data.name}`,
      data.phone && `Phone: ${data.phone}`,
      data.email && `Email: ${data.email}`,
      data.message && `Message: ${data.message}`,
    ].filter(Boolean).join("\n");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-brand/30 bg-brand-light p-8 text-center" role="status">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand text-ink">
          <Icon name="check" className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-xl font-bold">Thank you, {data.name.split(" ")[0]}!</h3>
        <p className="mt-2 text-sm text-ink/70">We've received your enquiry and will be in touch shortly. For a faster reply, message us on WhatsApp.</p>
        <a href={waLink(waText())} target="_blank" rel="noopener noreferrer" className="btn-dark mt-5">
          <Icon name="message" className="h-4 w-4" /> Continue on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Full name *
          <input className="field mt-1.5" required value={data.name} onChange={set("name")} autoComplete="name" />
        </label>
        <label className="block text-sm font-medium">
          Phone / WhatsApp
          <input className="field mt-1.5" type="tel" value={data.phone} onChange={set("phone")} autoComplete="tel" placeholder="e.g. 0801 234 5678" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Email
          <input className="field mt-1.5" type="email" value={data.email} onChange={set("email")} autoComplete="email" />
        </label>
        <label className="block text-sm font-medium">
          {interestLabel}
          <select className="field mt-1.5" value={data.interest} onChange={set("interest")}>
            <option value="">Select…</option>
            {interestOptions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
      </div>
      <label className="block text-sm font-medium">
        Message
        <textarea className="field mt-1.5 min-h-[120px]" value={data.message} onChange={set("message")} placeholder={messagePlaceholder} />
      </label>

      {/* honeypot */}
      <div className="hidden" aria-hidden>
        <label>Website<input tabIndex={-1} autoComplete="off" value={data.website} onChange={set("website")} /></label>
      </div>

      {status === "error" && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" disabled={status === "sending" || !data.name || (!data.phone && !data.email)} className="btn-primary disabled:opacity-50">
          {status === "sending" ? "Sending…" : type === "training" ? "Send registration enquiry" : "Send enquiry"}
        </button>
        <a
          href={waLink(waText())}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
        >
          <Icon name="message" className="h-4 w-4" /> Send via WhatsApp instead
        </a>
      </div>
      <p className="text-xs text-ink/50">Your details are only used to respond to your enquiry.</p>
    </form>
  );
}
