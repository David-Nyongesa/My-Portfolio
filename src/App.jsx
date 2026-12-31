import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { usePointerEffects } from "./effects";
import { me, projects, experience, skills, certificates } from "./data";
import { Project } from "./Project";
import { Lightbox } from "./Lightbox";
import { Contact } from "./Contact";
import { Nav } from "./Nav";
import { Hero } from "./Hero";

function savedTheme() {
  try {
    if (localStorage.theme) return localStorage.theme;
  } catch {}
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function App() {
  const [theme, setTheme] = useState(savedTheme);
  const [image, setImage] = useState(null);
  const ring = useRef(null);
  usePointerEffects(ring);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // The page renders after the browser has already looked for the #anchor.
  useEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  // Where the browser allows it, the new theme spreads out from the button.
  const toggleTheme = (e) => {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      setTheme(next);
      try {
        localStorage.theme = next;
      } catch {}
    };
    if (
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return apply();
    }
    const r = e.currentTarget.getBoundingClientRect();
    document.documentElement.style.setProperty(
      "--tx",
      r.left + r.width / 2 + "px",
    );
    document.documentElement.style.setProperty(
      "--ty",
      r.top + r.height / 2 + "px",
    );
    document.startViewTransition(() => flushSync(apply));
  };

  return (
    <>
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <div className="ring" ref={ring} aria-hidden="true" />
      <div className="progress" aria-hidden="true" />
      <Nav theme={theme} toggleTheme={toggleTheme} />

      <main id="top">
        <Hero />

        <section id="work">
          <h2 className="wrap">Projects</h2>
          {projects.map((p) => (
            <Project key={p.id} p={p} enlarge={setImage} />
          ))}
        </section>

        <section id="experience" className="wrap block">
          <h2>Experience and training</h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.org}>
                <p className="when">{e.when}</p>
                <div>
                  <h3>{e.title}</h3>
                  <p className="org">{e.org}</p>
                  <ul>
                    {e.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <h3 className="sub">Certificates</h3>
          <ul className="certs">
            {certificates.map((c) => (
              <li key={c.img}>
                <button
                  className="thumb"
                  onClick={() =>
                    setImage({
                      src: `/certs/${c.img}.webp`,
                      alt: c.title + " certificate",
                    })
                  }
                  aria-label={"View certificate: " + c.title}
                >
                  <img src={`/certs/${c.img}.webp`} alt="" loading="lazy" />
                </button>
                <h4>{c.title}</h4>
                <p>
                  {c.org}, {c.when}
                </p>
                {c.verify && (
                  <a href={c.verify} target="_blank" rel="noreferrer">
                    Verify
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="wrap block">
          <h2>Skills</h2>
          <dl className="skills">
            {Object.entries(skills).map(([group, list]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>
                  <ul>
                    {list.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <Contact />
      </main>

      <footer>
        <div className="wrap">
          © {new Date().getFullYear()} {me.name}
        </div>
      </footer>

      {image && <Lightbox image={image} close={() => setImage(null)} />}
    </>
  );
}
