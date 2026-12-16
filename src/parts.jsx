import { useEffect, useRef, useState } from "react";
import { me, projects, skills } from "./data";

const commands = {
  help: "Try: about, projects, skills, contact, clear",
  about: "Full-stack developer with a graphic design background.",
  projects: projects.map((p) => `${p.name} (${p.status})`).join(", "),
  skills: [...skills.Frontend, ...skills.Backend, ...skills.Tools].join(", "),
  contact: me.email,
};
export function Terminal() {
  const [log, setLog] = useState([["help", commands.help]]);
  const [cmd, setCmd] = useState("");
  const box = useRef();
  useEffect(() => {
    box.current.scrollTop = box.current.scrollHeight;
  }, [log]);
  const run = (e) => {
    e.preventDefault();
    const c = cmd.trim().toLowerCase();
    if (!c) return;
    setLog(
      c === "clear"
        ? []
        : [...log, [c, commands[c] || `Unknown command “${c}”. Type help.`]],
    );
    setCmd("");
  };
  return (
    <div className="terminal" ref={box}>
      {log.map(([c, out], i) => (
        <div key={i}>
          <b>$ {c}</b>
          <p>{out}</p>
        </div>
      ))}
      <form onSubmit={run}>
        <b>$</b>
        <input
          value={cmd}
          onChange={(e) => setCmd(e.target.value)}
          placeholder="type a command"
          aria-label="Terminal command"
        />
      </form>
    </div>
  );
}
export function Modal({ close, label, children }) {
  return (
    <div className="overlay" onClick={close}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={close} autoFocus>
          Close
        </button>
        {children}
      </div>
    </div>
  );
}
export function Palette({ close }) {
  const [q, setQ] = useState("");
  const items = [
    ...["about", "work", "skills", "journey", "contact"].map((s) => [
      "Go to " + s,
      "#" + s,
    ]),
    ...projects.map((p) => [p.name, "#project-" + p.id]),
    ["GitHub profile", me.github],
  ].filter(([n]) => n.toLowerCase().includes(q.toLowerCase()));
  const go = (url) => {
    close();
    url.startsWith("#")
      ? (location.hash = url)
      : open(url, "_blank", "noopener");
  };
  return (
    <Modal close={close} label="Search">
      <input
        autoFocus
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && items[0] && go(items[0][1])}
        placeholder="Search sections and projects"
      />
      {items.map(([n, u]) => (
        <button key={n} onClick={() => go(u)}>
          {n}
        </button>
      ))}
      {!items.length && <p>No matches. Try a project name.</p>}
    </Modal>
  );
}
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
    <section id="contact">
      <h2>Get in touch</h2>
      <div className="two">
        <div>
          <p className="lead">
            Hiring for a full-stack role? I’d like to hear from you.
          </p>
          <p>
            <a href={"mailto:" + me.email}>{me.email}</a>
          </p>
          <p>
            <a href={me.github}>GitHub</a>
          </p>
          {me.linkedin && (
            <p>
              <a href={me.linkedin}>LinkedIn</a>
            </p>
          )}
        </div>
        <form name="contact" onSubmit={send}>
          <input type="hidden" name="form-name" value="contact" />
          <label>
            Name
            <input name="name" required maxLength="100" />
          </label>
          <label>
            Email
            <input name="email" type="email" required maxLength="200" />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" required maxLength="4000" />
          </label>
          <button className="btn solid" disabled={busy}>
            Send message
          </button>
          <p role="status">{status}</p>
        </form>
      </div>
    </section>
  );
}
