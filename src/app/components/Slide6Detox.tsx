import { useState } from "react";
import { motion } from "motion/react";
import { AmbientBackground } from "./AmbientBackground";

const STEPS = [
  { id: 1, label: "Ignore", emojis: "👋👋", desc: "Let the noise pass through you" },
  { id: 2, label: "Enjoy", emojis: "❤️❤️", desc: "Love what you genuinely love" },
  { id: 3, label: "Respect", emojis: "❌❤️", desc: "Respect opinions, not attacks" },
  { id: 4, label: "Accept", emojis: "❤️❌", desc: "Accept what you can't change" },
  { id: 5, label: "Avoid", emojis: "❌❌", desc: "Walk away from toxicity" },
];

export function Slide6Detox({ isActive }: { isActive: boolean }) {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <div className="w-full h-full bg-black flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <AmbientBackground variant="red" />
      {isActive && (
        <div className="relative z-10 flex flex-col items-center">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: -30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-14"
          >
            <motion.p
              className="text-red-600 uppercase tracking-[0.3em] mb-2"
              style={{ fontSize: "0.75rem", fontWeight: 600 }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              The Formula
            </motion.p>
            <h1 className="text-white" style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)", fontWeight: 800, lineHeight: 1.1 }}>
              Validation{" "}
              <motion.span
                className="text-red-600 inline-block"
                animate={{ textShadow: ["0 0 0px rgba(220,38,38,0)", "0 0 25px rgba(220,38,38,0.4)", "0 0 0px rgba(220,38,38,0)"] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                Detox
              </motion.span>
            </h1>
          </motion.div>

          {/* Connecting line behind circles */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "80%", opacity: 0.15 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="absolute h-px bg-gradient-to-r from-transparent via-red-600 to-transparent"
            style={{ top: "52%" }}
          />

          {/* Five Circles */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, scale: 0, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.15, type: "spring", stiffness: 200 }}
                className="flex flex-col items-center cursor-pointer"
                onMouseEnter={() => setActiveStep(step.id)}
                onMouseLeave={() => setActiveStep(null)}
                onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
              >
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  animate={activeStep === step.id ? {
                    boxShadow: ["0 0 0px rgba(220,38,38,0)", "0 0 25px rgba(220,38,38,0.4)", "0 0 0px rgba(220,38,38,0)"],
                  } : {}}
                  transition={activeStep === step.id ? { duration: 1.5, repeat: Infinity } : { duration: 0.3 }}
                  className={`w-20 h-20 md:w-24 md:h-24 rounded-full border-2 flex flex-col items-center justify-center transition-colors duration-300 ${
                    activeStep === step.id
                      ? "border-red-600 bg-red-600/20"
                      : "border-white/20 bg-white/5"
                  }`}
                >
                  <motion.span
                    style={{ fontSize: "1.5rem" }}
                    animate={activeStep === step.id ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.6 }}
                  >
                    {step.emojis}
                  </motion.span>
                </motion.div>
                <motion.p
                  className={`mt-3 transition-colors duration-300 ${
                    activeStep === step.id ? "text-red-500" : "text-white"
                  }`}
                  style={{ fontSize: "0.85rem", fontWeight: 600 }}
                  animate={activeStep === step.id ? { y: [0, -2, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  {step.id}. {step.label}
                </motion.p>

                {/* Tooltip */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: activeStep === step.id ? 1 : 0,
                    y: activeStep === step.id ? 0 : 10,
                    height: activeStep === step.id ? "auto" : 0,
                  }}
                  className="overflow-hidden mt-2 max-w-[120px]"
                >
                  <p className="text-white/50 text-center" style={{ fontSize: "0.7rem" }}>
                    {step.desc}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Let it go */}
          <motion.p
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.8, duration: 0.8, type: "spring" }}
            className="text-red-600 mt-10 md:mt-14 tracking-[0.2em]"
            style={{ fontSize: "clamp(1rem, 2vw, 1.5rem)", fontWeight: 700 }}
          >
            <motion.span
              className="inline-block"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              Let it go!
            </motion.span>
          </motion.p>
        </div>
      )}
    </div>
  );
}
