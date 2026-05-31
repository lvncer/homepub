"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  text: string;
  speedMs?: number;
  onDone?: () => void;
};

export default function TypeWriter({ text, speedMs = 40, onDone }: Props) {
  const [displayed, setDisplayed] = useState("");
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    setDisplayed("");
    if (!text) return;

    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(interval);
        onDoneRef.current?.();
      }
    }, speedMs);

    return () => clearInterval(interval);
  }, [text, speedMs]);

  return <span>{displayed}</span>;
}
