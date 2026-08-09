import { useState, useRef, useEffect } from "react";

const LANGUAGES = ["English", "Tamil", "Hindi"];

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("English");
  const ref = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <div className="lang-switcher" ref={ref}>
      <button type="button" className="lang-trigger" onClick={() => setOpen((o) => !o)}>
        <i className="bi bi-globe2" />
        <span>{selected}</span>
        <i className="bi bi-chevron-down lang-caret" />
      </button>
      {open && (
        <ul className="lang-menu">
          {LANGUAGES.map((lang) => (
            <li key={lang}>
              <button
                type="button"
                className={`lang-option ${lang === selected ? "active" : ""}`}
                onClick={() => {
                  setSelected(lang);
                  setOpen(false);
                }}
              >
                {lang}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
