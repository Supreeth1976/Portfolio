"use client";

import { useEffect, useState } from "react";

/** Current time in Paris. Renders a placeholder on the server to avoid a hydration mismatch. */
export function ParisClock() {
  const [t, setT] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" });
    const tick = () => setT(fmt.format(new Date()));
    const first = requestAnimationFrame(tick);
    const id = setInterval(tick, 20_000);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(id);
    };
  }, []);
  return <span className="font-mono tabular-nums text-muted">{t}</span>;
}
