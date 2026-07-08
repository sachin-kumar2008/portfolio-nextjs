"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const canSubmit = name.trim() && email.trim() && message.trim() && status !== "sending";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    setStatus("sending");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data?.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorMessage(data?.message || "Something went wrong while saving your message.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Unable to reach the local server right now.");
    }
  }

  if (status === "success") {
    return (
      <div className="relative bg-card border border-line p-8 rotate-[-0.4deg] shadow-[0_14px_28px_-16px_rgba(36,32,25,0.35)] max-w-xl mx-auto text-center">
        <span className="tape w-16 h-6 -top-3 left-8 -rotate-6" />
        <p className="font-display font-bold text-xl">Message sent 🎉</p>
        <p className="font-hand text-teal text-lg mt-2">
          thanks for reaching out — I&apos;ll reply soon
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative bg-card border border-line p-6 sm:p-8 rotate-[-0.4deg] shadow-[0_14px_28px_-16px_rgba(36,32,25,0.35)] max-w-xl mx-auto text-left"
    >
      <span className="tape w-16 h-6 -top-3 left-8 -rotate-6" />

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="font-hand text-lg text-teal">
            your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Riya Sharma"
            required
            className="bg-paper border border-line rounded-md px-3 py-2 text-sm focus:border-teal transition-colors"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="font-hand text-lg text-teal">
            your email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            required
            className="bg-paper border border-line rounded-md px-3 py-2 text-sm focus:border-teal transition-colors"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5 mt-5">
        <label htmlFor="message" className="font-hand text-lg text-teal">
          what&apos;s the project?
        </label>
        <textarea
          id="message"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me a bit about what you need..."
          rows={4}
          required
          className="bg-paper border border-line rounded-md px-3 py-2 text-sm resize-none focus:border-teal transition-colors"
        />
      </div>

      <div className="mt-6 flex items-center gap-4 flex-wrap">
        <button
          type="submit"
          disabled={!canSubmit}
          className="font-display font-semibold bg-ink text-paper px-6 py-2.5 rounded-full hover:bg-teal transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {status === "sending" ? "Sending…" : "Send message ✉"}
        </button>
        <span className="font-hand text-muted text-base">
          {status === "error"
            ? errorMessage || "something went wrong — try again?"
            : "saved into your local MySQL database"}
        </span>
      </div>
    </form>
  );
}
