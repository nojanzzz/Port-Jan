"use client";

import { useState } from "react";

type State = "idle" | "sending" | "sent" | "error";

// Web3Forms (kept from v1). Works as a plain HTML POST without JS too.
export function ContactForm({ accessKey, email }: { accessKey: string; email: string }) {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      setState("sent");
      form.reset();
    } catch {
      setState("error");
    }
  }

  return (
    <form className="form" action="https://api.web3forms.com/submit" method="POST" onSubmit={onSubmit}>
      <input type="hidden" name="access_key" value={accessKey} />
      <input type="hidden" name="subject" value="New project enquiry from the portfolio" />
      <input type="checkbox" name="botcheck" className="visually-hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="field">
        <label htmlFor="cf-name">Name</label>
        <input id="cf-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="cf-email">Email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="cf-message">What should the device do?</label>
        <textarea id="cf-message" name="message" required />
      </div>
      <div>
        <button type="submit" className="btn btn--primary" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send message"}
        </button>
      </div>
      <p
        role="status"
        className={`form__status${state === "sent" ? " form__status--ok" : state === "error" ? " form__status--error" : ""}`}
      >
        {state === "sent" && "Thanks — your message was sent. I will reply by email."}
        {state === "error" && (
          <>Sorry, the message could not be sent. Please email me directly at <a href={`mailto:${email}`}>{email}</a>.</>
        )}
      </p>
    </form>
  );
}
