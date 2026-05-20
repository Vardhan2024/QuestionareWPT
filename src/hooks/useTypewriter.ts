import { useEffect, useState } from "react";

type Options = {
  lines: string[];
  charDelayMs?: number;
  linePauseMs?: number;
  onComplete?: () => void;
};

export function useTypewriter({
  lines,
  charDelayMs = 42,
  linePauseMs = 520,
  onComplete,
}: Options) {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [done, setDone] = useState(false);

  const completed = lines.slice(0, lineIndex);
  const currentLine = lines[lineIndex] ?? "";
  const activeText = currentLine.slice(0, charIndex);

  useEffect(() => {
    if (done || lines.length === 0) return;

    const current = lines[lineIndex];
    if (!current) {
      setDone(true);
      onComplete?.();
      return;
    }

    if (charIndex < current.length) {
      const t = window.setTimeout(() => setCharIndex((c) => c + 1), charDelayMs);
      return () => window.clearTimeout(t);
    }

    if (lineIndex < lines.length - 1) {
      const t = window.setTimeout(() => {
        setLineIndex((l) => l + 1);
        setCharIndex(0);
      }, linePauseMs);
      return () => window.clearTimeout(t);
    }

    const t = window.setTimeout(() => {
      setDone(true);
      onComplete?.();
    }, linePauseMs);
    return () => window.clearTimeout(t);
  }, [charIndex, lineIndex, done, lines, charDelayMs, linePauseMs, onComplete]);

  return { completed, activeText, done, isTyping: !done };
}
