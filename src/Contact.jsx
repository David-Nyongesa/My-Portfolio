import { useState } from "react";
import { me } from "./data";

export function Contact() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const send = async (e) => {
    e.preventDefault();
    const form = e.target;
    setBusy(true);
    setStatus("Sending…");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Message sent.");
    } catch {
      setStatus(`Message not sent. Please email ${me.email} instead.`);
    }
    setBusy(false);
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div>
          <h2>Get in touch</h2>
          <p>
            I’m looking for a software engineering role and I’d like to hear
            from you.
          </p>
          <a className="email" href={"mailto:" + me.email}>
            {me.email}
          </a>
          <ul>
            <li>
              <a href={me.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={me.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={me.resume} download>
                Resume (PDF)
              </a>
            </li>
            <li>
              <a href={me.cv} download>
                Full CV (PDF)
              </a>
            </li>
          </ul>
        </div>
        <form name="contact" onSubmit={send}>
          <input type="hidden" name="form-name" value="contact" />
          <label>
            Name
            <input name="name" required maxLength="100" autoComplete="name" />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              required
              maxLength="200"
              autoComplete="email"
            />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" required maxLength="4000" />
          </label>
          <button className="btn gold" disabled={busy}>
            Send message
          </button>
          <p role="status">{status}</p>
        </form>
      </div>
    </section>
  );
}
