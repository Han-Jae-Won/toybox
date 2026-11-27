"use client";

import { useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        } catch {
          /* 복사 권한이 없으면 조용히 무시 */
        }
      }}
      className="rounded-md px-2 py-0.5 text-[11px] font-semibold text-accent-2 hover:bg-background"
    >
      {done ? "복사됨!" : "복사"}
    </button>
  );
}
