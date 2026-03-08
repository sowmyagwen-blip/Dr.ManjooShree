import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Slide1Title } from "./components/Slide1Title";
import { Slide2Instagram } from "./components/Slide2Instagram";
import { Slide3Comments } from "./components/Slide3Comments";
import { Slide5Theory } from "./components/Slide5Theory";
import { Slide6Detox } from "./components/Slide6Detox";
import { Slide7Elon } from "./components/Slide7Elon";
import { Slide8Closing } from "./components/Slide8Closing";
import { SlideNavigation } from "./components/SlideNavigation";

const TOTAL_SLIDES = 7;

const slideComponents = [
  Slide1Title,
  Slide2Instagram,
  Slide3Comments,
  Slide5Theory,
  Slide6Detox,
  Slide7Elon,
  Slide8Closing,
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const goNext = useCallback(() => {
    if (currentSlide < TOTAL_SLIDES - 1) {
      setDirection(1);
      setCurrentSlide((prev) => prev + 1);
    }
  }, [currentSlide]);

  const goPrev = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide((prev) => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev]);

  const SlideComponent = slideComponents[currentSlide];

  return (
    <div className="w-full h-screen bg-black overflow-hidden relative select-none">
      {/* Slide number */}
      <div className="fixed top-4 right-4 md:top-6 md:right-6 z-50">
        <motion.span
          key={currentSlide}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white/20 tabular-nums"
          style={{ fontSize: "0.8rem" }}
        >
          {String(currentSlide + 1).padStart(2, "0")} / {String(TOTAL_SLIDES).padStart(2, "0")}
        </motion.span>
      </div>

      {/* Slides */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          initial={{ opacity: 0, x: direction >= 0 ? 80 : -80, filter: "blur(4px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, x: direction >= 0 ? -80 : 80, filter: "blur(4px)" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full"
        >
          <SlideComponent isActive={true} />
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <SlideNavigation
        currentSlide={currentSlide}
        totalSlides={TOTAL_SLIDES}
        onPrev={goPrev}
        onNext={goNext}
      />

      {/* Click zones for navigation */}
      <div
        className="fixed top-0 left-0 w-1/4 h-full z-30 cursor-w-resize opacity-0"
        onClick={goPrev}
      />
      <div
        className="fixed top-0 right-0 w-1/4 h-full z-30 cursor-e-resize opacity-0"
        onClick={goNext}
      />
    </div>
  );
}