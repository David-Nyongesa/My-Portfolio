import { me } from "./data";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-grid wrap">
        <div>
          <h1>{me.name}</h1>
          <p className="role">Software engineer</p>
          <p className="lead">
            I build full-stack web applications with React, Flask and
            PostgreSQL, with a graphic designer’s eye for how they look and
            read.
          </p>
          <div className="actions">
            <a className="btn gold" href="#work">
              View projects
            </a>
            <a className="btn" href={me.resume} download>
              Download resume
            </a>
          </div>
          <ul className="profiles">
            <li>
              <a href={me.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={me.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={"mailto:" + me.email}>Email</a>
            </li>
          </ul>
        </div>
        <div className="frame">
          <img
            src="/david-cutout.webp"
            width="900"
            height="1020"
            alt="David Nyongesa's graduation"
          />
        </div>
      </div>
    </section>
  );
}
