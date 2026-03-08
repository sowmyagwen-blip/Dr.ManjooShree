import { motion } from "motion/react";
import { AmbientBackground } from "./AmbientBackground";

export function Slide1Title({ isActive }: { isActive: boolean }) {
  return (
    <div className="w-full h-full bg-black flex flex-col items-center justify-center px-8 relative overflow-hidden">
      <AmbientBackground variant="red" />
      {isActive && (
        <div className="relative z-10 flex flex-col items-center">
          {/* Subtle top glow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute -top-40 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(220,38,38,0.12) 0%, transparent 70%)" }}
          />

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-red-600 mb-10"
          />

          <motion.h1
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white text-center"
            style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)", fontWeight: 700, lineHeight: 1.1 }}
          >
            You Are Not Your{" "}
            <motion.span
              className="text-red-600 inline-block"
              animate={{ textShadow: ["0 0 20px rgba(220,38,38,0)", "0 0 20px rgba(220,38,38,0.5)", "0 0 20px rgba(220,38,38,0)"] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
            >
              Likes
            </motion.span>.
          </motion.h1>

          <motion.h1
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-white text-center mt-2"
            style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)", fontWeight: 700, lineHeight: 1.1 }}
          >
            You Are Your{" "}
            <motion.span
              className="text-red-600 inline-block"
              animate={{ textShadow: ["0 0 20px rgba(220,38,38,0)", "0 0 20px rgba(220,38,38,0.5)", "0 0 20px rgba(220,38,38,0)"] }}
              transition={{ duration: 3, repeat: Infinity, delay: 2 }}
            >
              Life
            </motion.span>.
          </motion.h1>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="h-1 bg-red-600 mt-10"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.5, y: 0 }}
            transition={{ duration: 1, delay: 1.6 }}
            className="text-white/50 mt-8 tracking-[0.3em] uppercase text-center"
            style={{ fontSize: "clamp(0.65rem, 1.2vw, 0.9rem)" }}
          >
            A Psychologist's Journey Through the Validation Economy
          </motion.p>
        </div>
      )}
    </div>
  );
}
