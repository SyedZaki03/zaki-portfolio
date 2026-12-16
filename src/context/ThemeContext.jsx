
import { useEffect, useSyncExternalStore } from "react";
import { ThemeContext } from "./ThemeContextValue";

const themeStorageKey = "portfolio-theme";
const themeSubscribers = new Set();
let storedTheme = "dark";
let hasLoadedTheme = false;

function getStoredTheme() {
  if (!hasLoadedTheme) {
    try {
      storedTheme =
        window.localStorage.getItem(themeStorageKey) === "light"
          ? "light"
          : "dark";
    } catch (error) {
      console.error("Unable to read the saved portfolio theme.", error);
    }

    hasLoadedTheme = true;
  }

  return storedTheme;
}

function getServerTheme() {
  return "dark";
}

function notifyThemeSubscribers() {
  themeSubscribers.forEach((subscriber) => subscriber());
}

function handleStorageChange(event) {
  if (event.key !== themeStorageKey && event.key !== null) return;

  hasLoadedTheme = false;
  getStoredTheme();
  notifyThemeSubscribers();
}

function subscribeToTheme(subscriber) {
  themeSubscribers.add(subscriber);

  if (themeSubscribers.size === 1) {
    window.addEventListener("storage", handleStorageChange);
  }

  return () => {
    themeSubscribers.delete(subscriber);

    if (themeSubscribers.size === 0) {
      window.removeEventListener("storage", handleStorageChange);
    }
  };
}

function saveTheme(theme) {
  storedTheme = theme;
  hasLoadedTheme = true;

  try {
    window.localStorage.setItem(themeStorageKey, theme);
  } catch (error) {
    console.error("Unable to save the portfolio theme.", error);
  }

  notifyThemeSubscribers();
}

export function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getStoredTheme,
    getServerTheme
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    const themeColor = theme === "light" ? "#f5f8fc" : "#070b14";
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');

    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", themeColor);
    }
  }, [theme]);

  const toggleTheme = () => {
    saveTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
