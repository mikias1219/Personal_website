"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/data/profile";

/** Standard business hours in Addis Ababa: Monday to Friday, 09:00–18:00 local. */
function snapshot() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: site.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const hour = Number(get("hour"));
  const weekday = !["Sat", "Sun"].includes(get("weekday"));
  const open = weekday && hour >= 9 && hour < 18;
  return `${open ? "1" : "0"}|${get("hour")}:${get("minute")}`;
}

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
}

export function WorkingHours() {
  const value = useSyncExternalStore(subscribe, snapshot, () => "");
  if (!value) return <span>{site.location} · {site.utcOffset}</span>;
  const [open, time] = value.split("|");
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2">
      <span>
        {time} in {site.location.split(",")[0]} ({site.utcOffset})
      </span>
      <span
        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
          open === "1" ? "bg-ok/10 text-ok" : "bg-surface-2 text-muted"
        }`}
      >
        {open === "1" ? "Business hours" : "Outside business hours"}
      </span>
    </span>
  );
}
