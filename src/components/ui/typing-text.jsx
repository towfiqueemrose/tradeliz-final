// TypingText.jsx (client component)
"use client"

import React, { useEffect, useState } from "react";

export default function TypingText({ text = "Seamless", typingSpeed = 120, deletingSpeed = 60, pause = 900 }) {
  const [display, setDisplay] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let timer;

    if (!isDeleting && index <= text.length) {
      timer = setTimeout(() => {
        setDisplay(text.slice(0, index));
        setIndex((i) => i + 1);
      }, typingSpeed);
    } else if (isDeleting && index >= 0) {
      timer = setTimeout(() => {
        setDisplay(text.slice(0, index));
        setIndex((i) => i - 1);
      }, deletingSpeed);
    } else if (index > text.length) {
      timer = setTimeout(() => {
        setIsDeleting(true);
        setIndex(text.length - 1);
      }, pause);
    } else if (index < 0) {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setIndex(1);
      }, 200);
    }

    return () => clearTimeout(timer);
  }, [index, isDeleting, text, typingSpeed, deletingSpeed, pause]);

  return (
    <span className="inline-flex items-center align-baseline">
      {/* Fixed box so no layout shift */}
      <span className="font-semibold text-[#E91E63] whitespace-nowrap inline-block w-[8ch] text-left">
        {display}
      </span>
      <span className="ml-1 w-[2px] h-6 animate-blink bg-[#E91E63] inline-block" aria-hidden />
      <style jsx>{`
        .animate-blink { animation: blink 1s steps(2, start) infinite; }
        @keyframes blink { to { visibility: hidden; } }
      `}</style>
    </span>
  );
}