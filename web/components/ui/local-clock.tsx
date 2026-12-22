"use client";

import { useEffect, useState } from "react";

/**
 * The reference puts the local time beside "open to new projects", which
 * is a small, honest signal: it says a person is behind this and roughly
 * when they are awake.
 *
 * Rendered empty on the server and filled after mount — the server's
 * clock is not the one being reported, and a mismatch would hydrate
 * wrong. The row keeps its height either way so nothing shifts.
 */
export function LocalClock({
  location,
  timeZone = "America/Sao_Paulo",
}: {
  location: string;
  timeZone?: string;
}) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const read = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone,
        }).format(new Date()),
      );
    read();
    const id = setInterval(read, 30_000);
    return () => clearInterval(id);
  }, [timeZone]);

  const offset = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    timeZoneName: "shortOffset",
  })
    .formatToParts(new Date())
    .find((p) => p.type === "timeZoneName")?.value;

  return (
    <p suppressHydrationWarning>
      <span className="tabular-nums">{time ?? "--:--"}</span>
      {offset ? ` ${offset}` : null} · {location}
    </p>
  );
}
