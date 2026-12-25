"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "vp-text-scale";
const CHANGE_EVENT = "vp-text-scale-change";

const steps = [
  { value: "normal", label: "Aa", name: "Default text size", announce: "Default text size" },
  { value: "large", label: "Aa+", name: "Large text size", announce: "Large text size" },
  { value: "xlarge", label: "Aa++", name: "Extra large text size", announce: "Extra large text size" },
] as const;

type Step = (typeof steps)[number]["value"];

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getSnapshot(): Step {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "large" || stored === "xlarge" ? stored : "normal";
}

function getServerSnapshot(): Step {
  return "normal";
}

export function TextSizeControl() {
  const step = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const currentIndex = Math.max(
    0,
    steps.findIndex((entry) => entry.value === step),
  );
  const current = steps[currentIndex] ?? steps[0];
  const next = steps[(currentIndex + 1) % steps.length] ?? steps[0];

  function cycle() {
    const root = document.documentElement;
    if (next.value === "normal") {
      root.removeAttribute("data-text-scale");
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      root.setAttribute("data-text-scale", next.value);
      window.localStorage.setItem(STORAGE_KEY, next.value);
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 print:hidden">
      <button
        type="button"
        onClick={cycle}
        aria-label={`Aa — text size: ${current.name}. Activate for ${next.name.toLowerCase()}.`}
        title={`Text size: ${current.name} — click for ${next.name.toLowerCase()}`}
        className="flex min-h-11 items-center gap-2 rounded-[2px] border border-stone-deep bg-ivory px-3.5 py-2 text-espresso shadow-[0_10px_30px_-22px_rgba(30,27,24,0.8)] transition-colors hover:border-plum hover:text-plum"
      >
        <span aria-hidden="true" className="font-display text-[1rem] leading-none">
          {current.label}
        </span>
        <span className="text-[0.75rem] font-semibold uppercase tracking-[0.12em]">Text size</span>
      </button>
      <p aria-live="polite" className="sr-only">
        {current.announce}
      </p>
    </div>
  );
}
