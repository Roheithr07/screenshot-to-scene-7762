import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ayyappaHero from "@/assets/ayyappa-hero.jpg";
import sacredSteps from "@/assets/sabarimala-steps.jpg";

interface SacredIntroProps {
  onFinish: () => void;
}

export default function SacredIntro({ onFinish }: SacredIntroProps) {
  const [templeVisible, setTempleVisible] = useState(false);
  const [stepsVisible, setStepsVisible] = useState(false);
  const [wordsVisible, setWordsVisible] = useState(false);

  useEffect(() => {
    const templeTimer = window.setTimeout(() => setTempleVisible(true), 700);
    const stepsTimer = window.setTimeout(() => setStepsVisible(true), 1500);
    const wordsTimer = window.setTimeout(() => setWordsVisible(true), 2400);
    const finishTimer = window.setTimeout(onFinish, 8200);

    return () => {
      window.clearTimeout(templeTimer);
      window.clearTimeout(stepsTimer);
      window.clearTimeout(wordsTimer);
      window.clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
    <motion.div
      className="sacred-intro"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
      role="dialog"
      aria-modal="true"
      aria-label="Sri Hariharaputhiran Bhaktha Sabhai introduction"
    >
      <motion.img
        className="intro-temple-image"
        src={ayyappaHero}
        alt=""
        width={1536}
        height={1024}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: templeVisible ? 0.42 : 0, scale: templeVisible ? 1 : 1.06 }}
        transition={{ duration: 2.2, ease: "easeOut" }}
      />
      <motion.img
        className="intro-steps-image"
        src={sacredSteps}
        alt=""
        width={1536}
        height={1024}
        initial={{ opacity: 0, y: 34 }}
        animate={{ opacity: stepsVisible ? 0.72 : 0, y: stepsVisible ? 0 : 34 }}
        transition={{ duration: 1.9, ease: "easeOut" }}
      />
      <div className="intro-light-rays" aria-hidden="true" />
      <div className="intro-particles" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
      <div className="intro-center">
        <motion.span
          className="intro-om"
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          aria-hidden="true"
        >
          ॐ
        </motion.span>
        <motion.div
          className="intro-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: wordsVisible ? 1 : 0, y: wordsVisible ? 0 : 18 }}
          transition={{ duration: 1.3, ease: "easeOut" }}
        >
          <p className="intro-name font-tamil">ஸ்ரீ ஹரிஹர புத்திரன் பக்த சபை</p>
          <p className="intro-english font-display">SRI HARIHARAPUTHIRAN BHAKTHA SABHAI</p>
          <p className="intro-blessing font-tamil">ஸ்வாமியே சரணம் ஐயப்பா</p>
        </motion.div>
      </div>
      <Button
        className="intro-skip"
        variant="outline"
        size="sm"
        onClick={onFinish}
        aria-label="Skip introduction"
      >
        Skip intro <span aria-hidden="true">↗</span>
      </Button>
      <span className="intro-bottom-mark font-display" aria-hidden="true">
        SWAMIYE SARANAM AYYAPPA
      </span>
    </motion.div>
  );
}