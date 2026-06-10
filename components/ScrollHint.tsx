"use client";

import { useEffect, useState } from "react";

export default function ScrollHint() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hide = () => {
      if (window.scrollY > 40) setVisible(false);
    };
    window.addEventListener("scroll", hide);
    return () => window.removeEventListener("scroll", hide);
  }, []);

  if (!visible) return null;

  return (
    <div className="flex flex-col items-center gap-1 py-4 animate-bounce">
      <p className="text-[9px] uppercase tracking-widest text-white/20">scroll</p>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M8 2v12M3 9l5 5 5-5"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
