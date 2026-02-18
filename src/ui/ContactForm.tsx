"use client";

import { useState, type FormEvent } from "react";
import { saveInquiry } from "@/data/inquiries";

export function ContactForm({
  listingId,
  agentName,
}: {
  listingId: string;
  agentName: string;
}) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setError("Name, email, and a note are required.");
      return;
    }
    saveInquiry({
      listingId,
      name,
      email,
      phone,
      message,
      sentAt: new Date().toISOString(),
    });
    setError("");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-accent bg-accent-soft p-4">
        <p className="font-semibold text-accent">Inquiry saved on this device</p>
        <p className="mt-1 text-sm text-muted">
          Nothing was emailed. {agentName} would see this in a live MLS; here it
          stays in localStorage so you can confirm the form works.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-xl border border-line bg-card p-4">
      <p className="font-semibold">Contact {agentName}</p>
      {error ? <p className="text-sm text-rose-700">{error}</p> : null}
      <label className="block text-xs font-medium text-muted">
        Name
        <input
          name="name"
          required
          className="mt-1 h-10 w-full rounded-md border border-line px-2 text-sm text-foreground"
        />
      </label>
      <label className="block text-xs font-medium text-muted">
        Email
        <input
          name="email"
          type="email"
          required
          className="mt-1 h-10 w-full rounded-md border border-line px-2 text-sm text-foreground"
        />
      </label>
      <label className="block text-xs font-medium text-muted">
        Phone
        <input
          name="phone"
          className="mt-1 h-10 w-full rounded-md border border-line px-2 text-sm text-foreground"
        />
      </label>
      <label className="block text-xs font-medium text-muted">
        Message
        <textarea
          name="message"
          rows={4}
          required
          defaultValue="I would like a tour of this home."
          className="mt-1 w-full rounded-md border border-line px-2 py-2 text-sm text-foreground"
        />
      </label>
      <button
        type="submit"
        className="h-10 w-full rounded-md bg-accent text-sm font-semibold text-white hover:bg-accent-hover"
      >
        Send inquiry
      </button>
    </form>
  );
}
