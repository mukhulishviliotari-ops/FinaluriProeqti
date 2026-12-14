"use client";

import { useEffect } from "react";
import styles from "./Bright.module.css";

export default function Bright() {
  useEffect(() => {
    const savedTheme = window.localStorage.getItem("theme");
    document.documentElement.dataset.theme = savedTheme === "light" ? "light" : "dark";
  }, []);

  function toggleTheme() {
    const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("theme", nextTheme);
  }

  return (
    <button
      type="button"
      className={styles.navButton}
      onClick={toggleTheme}
      aria-label="ფერის თემის შეცვლა"
    >
      კაშკაშა
    </button>
  );
}
