"use client";

import { useEffect, useState } from "react";
import { serviceOptions, contactEmail } from "@/lib/content";

type Status = "idle" | "sending" | "ok" | "err";
type Role = "buyer" | "vendor";

export default function Enquiry() {
  const [role, setRole] = useState<Role>("buyer");
  const [service, setService] = useState<string>(serviceOptions[0]);
  const [status, setStatus] = useState<Status>("idle");
  const [note, setNote] = useState("");

  // Listen for the chatbot handoff, which pre-fills role + service.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const d = (e as CustomEvent).detail as { role?: Role; service?: string };
      if (d?.role) setRole(d.role);
      if (d?.service && serviceOptions.includes(d.service)) setService(d.service);
    };
    window.addEventListener("bl:prefill", onPrefill as EventListener);
    return () =>
      window.removeEventListener("bl:prefill", onPrefill as EventListener);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — bots fill hidden fields; humans don't.
    if (data.get("botcheck")) return;

    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!key) {
      setStatus("err");
      setNote(
        `The form isn't connected yet. Add a Web3Forms key, or email ${contactEmail} directly.`
      );
      return;
    }

    setStatus("sending");
    setNote("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: key,
          subject: `New Blackline enquiry — ${
            role === "vendor" ? "Vendor" : "Buyer"
          } — ${service}`,
          from_name: "Blackline Website",
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          phone: data.get("phone"),
          role,
          service,
          message: data.get("message"),
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("ok");
        setNote("Thank you — we'll be in touch at the email you provided.");
        form.reset();
      } else {
        setStatus("err");
        setNote(
          `Something went wrong. Please try again or email ${contactEmail}.`
        );
      }
    } catch {
      setStatus("err");
      setNote(`Network error. Please try again or email ${contactEmail}.`);
    }
  }

  return (
    <section className="enquiry" id="enquiry">
      <span className="amb hot drift2" aria-hidden="true" />
      <div className="wrap">
        <div className="seg">
          <span className="tag">
            <span className="dot" />
            Buyers &amp; vendors
          </span>
          <h2>
            Open a<br />
            <span>channel.</span>
          </h2>
          <p className="subp">
            Buying a service or offering one — send it through and we&apos;ll
            route it to the right team within one working day.
          </p>
          <div className="segchips">
            <button
              type="button"
              className={"chip" + (role === "buyer" ? " on" : "")}
              onClick={() => setRole("buyer")}
            >
              I&apos;m buying
            </button>
            <button
              type="button"
              className={"chip" + (role === "vendor" ? " on" : "")}
              onClick={() => setRole("vendor")}
            >
              I&apos;m a supplier
            </button>
          </div>
        </div>

        <form className="form glass-dark seg" onSubmit={onSubmit}>
          <input
            type="text"
            name="botcheck"
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <div className="row">
            <label htmlFor="f-name">Full name</label>
            <input id="f-name" name="name" type="text" required placeholder="Your name" />
          </div>
          <div className="row">
            <label htmlFor="f-email">Work email</label>
            <input id="f-email" name="email" type="email" required placeholder="you@company.com" />
          </div>
          <div className="row">
            <label htmlFor="f-company">Company</label>
            <input id="f-company" name="company" type="text" placeholder="Company name" />
          </div>
          <div className="row">
            <label htmlFor="f-phone">Phone</label>
            <input id="f-phone" name="phone" type="tel" placeholder="+971 ..." />
          </div>
          <div className="row">
            <label htmlFor="f-service">Service</label>
            <select
              id="f-service"
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              {serviceOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
          <div className="row">
            <label htmlFor="f-message">Message</label>
            <textarea
              id="f-message"
              name="message"
              required
              placeholder="Tell us what you need or supply"
            />
          </div>
          <div className="consent">
            <input id="f-consent" name="consent" type="checkbox" required />
            <label htmlFor="f-consent">
              I agree to be contacted about my enquiry and to the privacy policy.
            </label>
          </div>
          <button className="btn" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Transmit enquiry →"}
          </button>
          {note && (
            <p className={"formnote " + (status === "ok" ? "ok" : "err")}>{note}</p>
          )}
        </form>
      </div>
    </section>
  );
}
