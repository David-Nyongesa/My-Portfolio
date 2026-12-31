import { useEffect, useState } from "react";
import { me } from "./data";

const sections = [
  ["work", "Projects"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

export function Nav({ theme, toggleTheme }) {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setSolid(scrollY > 24);
      const passed = sections.filter(
        ([id]) =>
          document.getElementById(id).getBoundingClientRect().top <
          innerHeight / 3,
      );
      setActive(passed.at(-1)?.[0] ?? "");
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={solid ? "nav solid" : "nav"}>
      <div className="wrap">
        <a href="#top" className="logo" aria-label={me.short + ", back to top"}>
          DN
        </a>
        <nav aria-label="Sections">
          {sections.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "true" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          className="theme"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {theme === "dark" ? (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" />
              </>
            ) : (
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
            )}
          </svg>
        </button>
      </div>
    </header>
  );
}
