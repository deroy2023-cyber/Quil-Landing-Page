"use client";

import { useEffect, useRef, useState } from "react";

export default function CopyCommand({ command, className = "", style }: { command: string; className?: string; style?: React.CSSProperties }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      // Fallback for browsers without clipboard API access (e.g. non-secure origins)
      const ta = document.createElement("textarea");
      ta.value = command;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  }

  return (
    <p className={`cmd ${className}`.trim()} style={style}>
      <span className="cmd-sigil" aria-hidden="true">$</span>
      <code className="cmd-text">{command}</code>
      <button type="button" className="cmd-copy" onClick={copy} aria-label={copied ? "Copied" : "Copy command"}>
        {copied ? (
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5 6.5 12 13 4.5" /></svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 5.5V3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2" /></svg>
        )}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? "Command copied to clipboard" : ""}</span>
    </p>
  );
}
