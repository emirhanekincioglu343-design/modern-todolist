// ============================================================
// CONTEXT: ThemeContext
//
// React Context API ile global tema yönetimi.
// Context, prop drilling (her componente prop geçme) sorununu çözer.
//
// Öğretici Notlar:
// - createContext — global state oluşturur
// - useContext — context'i tüketir
// - Custom hook pattern (useTheme) — context kullanımını güvenli yapar
// - Provider pattern — alt componentlere değer sağlar
// ============================================================

import React, {
  createContext,
  useContext,
  useEffect,
} from "react";
import type { ReactNode } from "react"; // Sadece tip — import type kullan
import type { Theme } from "../types/todo";
import useLocalStorage from "../hooks/useLocalStorage";

/**
 * Context'in içinde tutacağı verinin tipi
 */
interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  isDark: boolean;
}

/**
 * Context oluşturma — başlangıç değeri undefined
 * undefined kullanma sebebi: Provider dışında kullanımı yakalamak
 */
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * ThemeProvider — uygulamanın en üstüne sarılır
 * Tüm alt componentler theme state'ine erişebilir
 *
 * @param children - React.ReactNode — herhangi bir JSX içerik
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  // useLocalStorage hook'u ile tema kalıcı hale geliyor
  const [theme, setTheme] = useLocalStorage<Theme>("todo-theme", "light");

  /**
   * Tema değiştiğinde HTML root element'e "dark" class'ı ekle/çıkar
   * Tailwind CSS'in dark mode'u bu class'a göre çalışır
   */
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    // Functional update: önceki değere göre güncelle
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const value: ThemeContextType = {
    theme,
    toggleTheme,
    isDark: theme === "dark",
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

/**
 * Custom Hook: useTheme
 *
 * ThemeContext'i güvenli şekilde tüketir.
 * Provider dışında kullanılırsa anlamlı hata mesajı verir.
 *
 * Bu pattern production projelerde standarttır!
 */
export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);

  // Context undefined ise Provider olmadan kullanılıyor demektir
  if (context === undefined) {
    throw new Error("useTheme, ThemeProvider içinde kullanılmalıdır!");
  }

  return context;
}
