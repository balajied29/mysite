"use client";

import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

/** The time in Shillong. Empty until the browser takes over, so a prerendered time never shows. */
export default function LocalTime() {
  const [now, setNow] = useState("");

  useEffect(() => {
    const tick = () => setNow(format.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className="clock">
      {now && <><span className="sr-only">Time in Shillong: </span>{now}</>}
    </p>
  );
}
