"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/config/site";
import { SERVICES } from "@/content/services";

/**
 * Enquiry form. If `formEndpoint` is set in site.ts (Formspree / Web3Forms) it is sent there;
 * otherwise it opens the visitor's email app with the message filled in.
 */
export default function ContactForm() {
  const ref = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<{ kind: "" | "ok" | "err" | "busy"; msg: string }>({ kind: "", msg: "" });

  // Pre-select a service when arriving from a service page (?service=...)
  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get("service");
    const select = ref.current?.elements.namedItem("service") as HTMLSelectElement | null;
    if (service && select) select.value = service;
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) return form.reportValidity();
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const service = SERVICES.find((s) => s.slug === data.service)?.title || "Not specified";

    if (site.formEndpoint) {
      setStatus({ kind: "busy", msg: "Sending…" });
      try {
        const res = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...data, service, _subject: `New enquiry from ${data.name}` }),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus({ kind: "ok", msg: "Thank you! Your message has been sent. We'll reply shortly." });
      } catch {
        setStatus({ kind: "err", msg: `Sorry, something went wrong. Please email us at ${site.email}.` });
      }
      return;
    }

    const body = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "-"}\nService: ${service}\n\n${data.message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${service}`)}&body=${encodeURIComponent(body)}`;
    setStatus({ kind: "ok", msg: "Your email app should now open with your message. Just press send." });
  }

  return (
    <form ref={ref} className="form" noValidate onSubmit={onSubmit}>
      <label>Full name *<input name="name" required autoComplete="name" /></label>
      <div className="form-row">
        <label>Email *<input type="email" name="email" required autoComplete="email" /></label>
        <label>Phone<input type="tel" name="phone" autoComplete="tel" /></label>
      </div>
      <label>
        Service
        <select name="service" defaultValue="">
          <option value="">Select a service (optional)</option>
          {SERVICES.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
        </select>
      </label>
      <label>Message *<textarea name="message" rows={5} required placeholder="Where would you like to go, when, and how many travellers?" /></label>
      <label className="check">
        <input type="checkbox" name="consent" required />
        <span>I agree to {site.brand} using my details to reply, as described in the <Link href="/privacy-policy/">Privacy Policy</Link>. *</span>
      </label>
      <button className="btn btn-primary btn-lg btn-block" type="submit" disabled={status.kind === "busy"}>Send message</button>
      {status.msg && <p className={`form-status ${status.kind}`} role="status">{status.msg}</p>}
    </form>
  );
}
