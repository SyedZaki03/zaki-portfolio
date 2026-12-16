
import { useRef, useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "../context/useTheme";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ isHomePage = false }) {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const homePrefix = isHomePage ? "" : "/";

  const closeMenu = (deferFocus = false) => {
    setMenuOpen(false);

    if (deferFocus) {
      window.setTimeout(() => menuButtonRef.current?.focus(), 0);
    } else {
      menuButtonRef.current?.focus();
    }
  };

  return (
    <header
      className="navbar"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) closeMenu();
      }}
    >
      <a href={`${homePrefix}#home`} className="logo">
        SYED ZAKI UL HASSAN<span>.</span>
      </a>

      <nav
        id="primary-navigation"
        aria-label="Primary navigation"
        className={`nav-links ${menuOpen ? "open" : ""}`}
      >
        {links.map((link) => (
          <a
            key={link.label}
            href={`${homePrefix}${link.href}`}
            onClick={() => {
              if (menuOpen) closeMenu(true);
            }}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <button
          type="button"
          className="theme-button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          aria-pressed={theme === "light"}
          title="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun size={19} aria-hidden="true" />
          ) : (
            <Moon size={19} aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          className="menu-button"
          ref={menuButtonRef}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        >
          {menuOpen ? (
            <X size={19} aria-hidden="true" />
          ) : (
            <Menu size={19} aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
