import { useEffect, useState } from "react";
import { me, projects, skills, journey } from "./data";
import { Terminal, Palette, Modal, Contact } from "./parts";

const sections = ["about", "work", "skills", "journey", "contact"];
export default function App() {
  const [hash, setHash] = useState(location.hash);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.theme || "dark";
    } catch {
      return "dark";
    }
  });
  const [palette, setPalette] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const [filter, setFilter] = useState("All");
  const [cert, setCert] = useState(null);
  const project = projects.find((p) => hash === "#project-" + p.id);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.theme = theme;
    } catch {}
  }, [theme]);
  useEffect(() => {
    const onHash = () => {
      setHash(location.hash);
      setMenu(false);
    };
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((v) => !v);
      }
      if (e.key === "Escape") {
        setPalette(false);
        setCert(null);
      }
    };
    const onScroll = () =>
      setActive(
        sections
          .filter(
            (id) =>
              document.getElementById(id)?.getBoundingClientRect().top < 200,
          )
          .pop() || "",
      );
    addEventListener("hashchange", onHash);
    addEventListener("keydown", onKey);
    addEventListener("scroll", onScroll);
    return () => {
      removeEventListener("hashchange", onHash);
      removeEventListener("keydown", onKey);
      removeEventListener("scroll", onScroll);
    };
  }, []);
  useEffect(() => {
    if (project) scrollTo(0, 0);
    else document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  const tags = ["All", ...new Set(projects.flatMap((p) => p.tags))];
  return (
    <>
      <header className="nav">
        <a href="#top" className="logo">
          {me.name}
        </a>
        <nav className={menu ? "links open" : "links"}>
          {sections.map((s) => (
            <a key={s} href={"#" + s} className={active === s ? "on" : ""}>
              {s[0].toUpperCase() + s.slice(1)}
            </a>
          ))}
        </nav>
        <button onClick={() => setPalette(true)} title="Ctrl K">
          Search
        </button>
        <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? "Light" : "Dark"}
        </button>
        <button
          className="burger"
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
        >
          Menu
        </button>
      </header>
      <main id="top">
        {project ? (
          <CaseStudy key={project.id} p={project} />
        ) : (
          <>
            <section className="hero">
              <div>
                <h1>I design it, then I build the whole thing.</h1>
                <p className="lead">
                  I’m David, a full-stack developer with a graphic design
                  background, looking for a full-stack role.
                </p>
                <div className="row">
                  <a className="btn solid" href="#work">
                    See my work
                  </a>
                  <a className="btn" href="#contact">
                    Contact me
                  </a>
                  {me.resume && (
                    <a className="btn" href={me.resume} download>
                      Download résumé
                    </a>
                  )}
                </div>
                <Terminal />
              </div>
              <figure className="portrait">
                <img
                  src="/img/david.jpg"
                  alt="David Nyongesa in his graduation cap and gown"
                />
                <figcaption>
                  Moringa School graduation, Software Engineering
                </figcaption>
              </figure>
            </section>
            <section id="about">
              <h2>About me</h2>
              <div className="two">
                <p className="lead">
                  I studied graphic design at Shang Tao before software
                  engineering at Moringa. That means I think about layout, type
                  and clarity while I’m writing the API behind them.
                </p>
                <p>
                  My recent work is built around how Kenyan businesses and
                  renters actually operate: M-Pesa payments, small-shop stock
                  keeping and trustworthy rentals.
                </p>
              </div>
            </section>
            <section id="work">
              <h2>Projects</h2>
              <div className="row">
                {tags.map((t) => (
                  <button
                    key={t}
                    className={filter === t ? "on" : ""}
                    onClick={() => setFilter(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {projects
                .filter((p) => filter === "All" || p.tags.includes(filter))
                .map((p) => (
                  <article className={"project " + p.id} key={p.id}>
                    <div>
                      <span className="status">{p.status}</span>
                      <h3>{p.name}</h3>
                      <p>{p.summary}</p>
                      <div className="row">
                        <a className="btn solid" href={"#project-" + p.id}>
                          Read about {p.name}
                        </a>
                        <Links p={p} />
                      </div>
                    </div>
                    <ul>
                      {Object.entries(p.features).map(([k, v]) => (
                        <li key={k}>
                          <b>{k}</b>
                          <span>{v[0]}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
            </section>
            <section id="skills">
              <h2>Skills</h2>
              <div className="skills">
                {Object.entries(skills).map(([k, v]) => (
                  <div key={k}>
                    <h3>{k}</h3>
                    <div className="row">
                      {v.map((s) => (
                        <span className="chip" key={s}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
            <section id="journey">
              <h2>Training and certificates</h2>
              <ol className="timeline">
                {journey.map((j) => (
                  <li key={j.img}>
                    <time>{j.when}</time>
                    <div>
                      <h3>{j.title}</h3>
                      <p>{j.org}</p>
                      <div className="row">
                        <button onClick={() => setCert(j)}>
                          View certificate
                        </button>
                        {j.verify && (
                          <a
                            className="btn"
                            href={j.verify}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Verify on Credly
                          </a>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            <Contact />
          </>
        )}
      </main>
      <footer>
        © {new Date().getFullYear()} {me.name}. Designed and built by me with
        React.
      </footer>
      {palette && <Palette close={() => setPalette(false)} />}
      {cert && (
        <Modal close={() => setCert(null)} label={cert.title}>
          <img src={`/img/${cert.img}.jpg`} alt={cert.title + " certificate"} />
        </Modal>
      )}
    </>
  );
}
function Links({ p }) {
  return (
    <>
      {p.live && (
        <a className="btn" href={p.live} target="_blank" rel="noreferrer">
          Open live demo
        </a>
      )}
      <a className="btn" href={p.code} target="_blank" rel="noreferrer">
        View code
      </a>
    </>
  );
}
function CaseStudy({ p }) {
  const keys = Object.keys(p.features);
  const [tab, setTab] = useState(keys[0]);
  return (
    <section className="case">
      <a href="#work">Back to all projects</a>
      <span className="status">{p.status}</span>
      <h1>{p.name}</h1>
      <p className="lead">{p.summary}</p>
      <div className="row">
        <Links p={p} />
      </div>
      <div className="row tabs">
        {keys.map((k) => (
          <button
            key={k}
            className={tab === k ? "on" : ""}
            onClick={() => setTab(k)}
          >
            {k}
          </button>
        ))}
      </div>
      <ul className="features">
        {p.features[tab].map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </section>
  );
}
