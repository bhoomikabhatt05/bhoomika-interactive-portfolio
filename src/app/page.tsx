"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import IntroScene from "@/components/universe/IntroScene";
import UniverseExperience from "@/components/universe/UniverseExperience";
import ClassicPortfolio from "@/components/ClassicPortfolio";

type ViewMode = "intro" | "universe" | "classic";

function PortfolioShell() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("view");

  const [mode, setMode] = useState<ViewMode>(() => {
    if (initialParam === "universe") return "universe";
    if (initialParam === "classic") return "classic";
    return "intro";
  });

  const switchMode = (next: ViewMode) => {
    setMode(next);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (next === "intro") {
        url.searchParams.delete("view");
      } else {
        url.searchParams.set("view", next);
      }
      window.history.replaceState({}, "", url.toString());
    }
  };

  if (mode === "universe") {
    return (
      <UniverseExperience
        onSwitchToClassic={() => switchMode("classic")}
      />
    );
  }

  if (mode === "classic") {
    return (
      <ClassicPortfolio
        onSwitchToUniverse={() => switchMode("universe")}
      />
    );
  }

  return (
    <IntroScene
      onEnterUniverse={() => switchMode("universe")}
      onViewClassic={() => switchMode("classic")}
    />
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#FAF8F5]" />}>
      <PortfolioShell />
    </Suspense>
  );
}
