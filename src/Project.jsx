import { useState } from "react";

const path = (shot) => `/shots/${shot.file}.webp`;

export function Project({ p, enlarge }) {
  const [current, setCurrent] = useState(0);
  const shot = p.shots[current];
  const nextIndex = (current + 1) % p.shots.length;
  const next = p.shots[nextIndex];

  return (
    <article className={"project " + p.id} id={"project-" + p.id}>
      <div className="wrap">
        <header>
          <div>
            <h3>{p.name}</h3>
            <p className="kind">{p.kind}</p>
          </div>
          <span className={p.status === "Live" ? "status live" : "status"}>
            {p.status}
          </span>
        </header>

        <p className="summary">{p.summary}</p>

        <div className="picker" role="group" aria-label={p.name + " screens"}>
          {p.shots.map((s, i) => (
            <button
              key={s.file}
              aria-pressed={i === current}
              onClick={() => setCurrent(i)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="stage">
          <button
            className="window"
            onClick={() => enlarge({ src: path(shot), alt: shot.alt })}
            aria-label={"Enlarge: " + shot.alt}
          >
            <span className="bar" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <img
              key={shot.file}
              src={path(shot)}
              width="1600"
              height="938"
              alt={shot.alt}
              loading="lazy"
            />
          </button>
          <button
            className="peek"
            onClick={() => setCurrent(nextIndex)}
            aria-label={"Show " + next.label}
          >
            <img
              src={path(next)}
              width="1600"
              height="938"
              alt=""
              loading="lazy"
            />
          </button>
        </div>
        <p className="note">Screens run with demo data</p>

        <dl className="facts">
          {p.facts.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <ul className="done">
          {p.done.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>

        <div className="about">
          <p>
            <b>My role:</b> {p.role}
          </p>
          <p>
            <b>Built with:</b> {p.stack}
          </p>
          {p.next && <p>{p.next}</p>}
        </div>

        <div className="actions">
          {p.live && (
            <a
              className="btn gold"
              href={p.live}
              target="_blank"
              rel="noreferrer"
            >
              Open live demo
            </a>
          )}
          <a className="btn" href={p.code} target="_blank" rel="noreferrer">
            View code
          </a>
        </div>
      </div>
    </article>
  );
}
