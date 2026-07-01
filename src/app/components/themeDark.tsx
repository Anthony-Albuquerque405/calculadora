"use client";

import { useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemaDark() {
  const [darkMode, setDarkMode] = useState(false);

  // darkMode
  function toggleDarkMode() {
    setDarkMode(!darkMode);

    if (darkMode) {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }
  // fim darkMode

  return (
    <>
      <div className="fixed bottom-24 right-6 z-50 flex items-center justify-center group">
        <span className="absolute inset-0 inline-flex h-full w-full rounded-full bg-cyan-800 opacity-40 animate-ping"></span>
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-full hover:bg-gray-700"
        >
          {darkMode ? (
            <Sun className="text-amber-500 animate-pulse" />
          ) : (
            <Moon className="text-blue-500 animate-pulse" />
          )}
        </button>
      </div>
    </>
  );
}
