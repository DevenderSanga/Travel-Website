
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("ww-theme") || "light"
  );

  const [direction, setDirection] = useState(
    () => localStorage.getItem("ww-direction") || "ltr"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("dir", direction);

    localStorage.setItem("ww-theme", theme);
    localStorage.setItem("ww-direction", direction);
  }, [theme, direction]);

  const toggleTheme = () => {
    setTheme((prev) => prev === "light" ? "dark" : "light");
  };

  const toggleDirection = () => {
    setDirection((prev) => prev === "ltr" ? "rtl" : "ltr");
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        direction,
        setTheme,
        setDirection,
        toggleTheme,
        toggleDirection
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useTheme must be used inside ThemeProvider"
    );
  }

  return context;
}
