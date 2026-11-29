import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { createFileRoute } from "@tanstack/react-router";

import HomePage from "@/components/home-page";
import SacredIntro from "@/components/sacred-intro";
import { shouldPlayIntro } from "@/lib/intro-preferences";

const INTRO_SESSION_KEY = "hariharaputhiran-intro-played";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Sri Hariharaputhiran Bhaktha Sabhai | Ayyappa Devotees",
      },
      {
        name: "description",
        content:
          "ஸ்ரீ ஹரிஹர புத்திரன் பக்த சபை — a devotional home for Lord Ayyappa's devotees, Sabarimala pilgrimage guidance, and Sabha announcements.",
      },
      {
        property: "og:title",
        content: "Sri Hariharaputhiran Bhaktha Sabhai",
      },
      {
        property: "og:description",
        content:
          "ஸ்ரீ ஹரிஹர புத்திரன் பக்த சபை — Swamiye Saranam Ayyappa.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IndexPage,
});

function IndexPage() {
  const [introVisible, setIntroVisible] = useState(false);

  useEffect(() => {
    let alreadyPlayed = false;
    try {
      alreadyPlayed = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "true";
    } catch {
      alreadyPlayed = false;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (shouldPlayIntro(alreadyPlayed, prefersReducedMotion)) {
      setIntroVisible(true);
    }
  }, []);

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "true");
    } catch {
      // The intro still closes if browser storage is unavailable.
    }
    setIntroVisible(false);
  }, []);

  return (
    <>
      <HomePage />
      <AnimatePresence>
        {introVisible ? <SacredIntro key="sacred-intro" onFinish={finishIntro} /> : null}
      </AnimatePresence>
    </>
  );
}
