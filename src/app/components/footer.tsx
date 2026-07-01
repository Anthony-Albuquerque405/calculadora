"use client";

import { useState, useEffect } from "react";

export default function Footer() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  // Update the time every second

  useEffect(() => {
    const thora = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(thora);
  }, []);

  // End update the time for second

  return (
    <div className="flex items-center justify-center h-min p-3.5 bg-gray-800 text-white dark:bg-gray-900 dark:text-white ">
      <p>
        &copy; {new Date().getFullYear()} Todos os direitos resevado. {time}
      </p>
    </div>
  );
}
