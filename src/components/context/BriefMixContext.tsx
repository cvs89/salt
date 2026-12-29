"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";

interface BriefMixContextValue {
  selectedDisciplines: string[];
  briefNote: string;
  toggleDiscipline: (title: string) => void;
  addDisciplineAndScroll: (title: string, note?: string) => void;
  setBriefNote: (note: string) => void;
  clearMix: () => void;
}

const BriefMixContext = createContext<BriefMixContextValue | null>(null);

export function BriefMixProvider({ children }: { children: ReactNode }) {
  const [selectedDisciplines, setSelectedDisciplines] = useState<string[]>([]);
  const [briefNote, setBriefNote] = useState("");

  const toggleDiscipline = useCallback((title: string) => {
    setSelectedDisciplines((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  }, []);

  const addDisciplineAndScroll = useCallback(
    (title: string, note?: string) => {
      setSelectedDisciplines((prev) =>
        prev.includes(title) ? prev : [...prev, title]
      );
      if (note) {
        setBriefNote(note);
      }
      const target = document.querySelector("#contact");
      if (target) {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      }
    },
    []
  );

  const clearMix = useCallback(() => {
    setSelectedDisciplines([]);
    setBriefNote("");
  }, []);

  return (
    <BriefMixContext.Provider
      value={{
        selectedDisciplines,
        briefNote,
        toggleDiscipline,
        addDisciplineAndScroll,
        setBriefNote,
        clearMix,
      }}
    >
      {children}
    </BriefMixContext.Provider>
  );
}

export function useBriefMix() {
  const ctx = useContext(BriefMixContext);
  if (!ctx) {
    throw new Error("useBriefMix must be used inside BriefMixProvider");
  }
  return ctx;
}
