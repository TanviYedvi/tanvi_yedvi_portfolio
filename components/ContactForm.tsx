"use client";
import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

const field = "w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-sm outline-none focus:border-violet";

export function ContactForm({ accessKey }: { accessKey: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const data = new FormData(form);
      data.append("access_key", accessKey);
      data.append("subject", "New message from your portfolio");
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      if (!(await res.json()).success) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <label className="block text-sm">Name<input name="name" required maxLength={100} autoComplete="name" className={`${field} mt-1`} /></label>
      <label className="block text-sm">Email<input name="email" type="email" required maxLength={150} autoComplete="email" className={`${field} mt-1`} /></label>
      <label className="block text-sm">Message<textarea name="message" required minLength={10} maxLength={3000} rows={5} className={`${field} mt-1`} /></label>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden />
      <button disabled={status === "sending"} className="inline-flex items-center gap-2 rounded-full bg-violet px-6 py-3 text-sm font-medium transition hover:-translate-y-0.5 disabled:opacity-60">
        <Send className="size-4" /> {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" className="text-sm text-lav">
        {status === "sent" && "Thank you. Your message has been sent."}
        {status === "error" && "The message could not be sent. Please try again later."}
      </p>
    </form>
  );
}
