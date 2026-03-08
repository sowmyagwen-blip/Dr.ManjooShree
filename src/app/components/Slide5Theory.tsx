import { motion } from "motion/react";
import { AmbientBackground } from "./AmbientBackground";

export function Slide5Theory({ isActive }: { isActive: boolean }) {
  return (
    <div className="w-full h-full bg-black flex flex-col items-center justify-center px-8 relative overflow-hidden">
      <AmbientBackground variant="minimal" />
      {isActive && (
        <div className="max-w-3xl text-center relative z-10">
          {/* Year */}
          <motion.div
            initial={{ opacity: 0, scale: 3, filter: "blur(20px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, type: "spring" }}
            className="mb-6 relative"
          >
            {/* Glow behind year */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="w-40 h-20 rounded-full" style={{ background: "radial-gradient(ellipse, rgba(220,38,38,0.2) 0%, transparent 70%)" }} />
            </motion.div>
            <span className="text-red-600 relative" style={{ fontSize: "clamp(3rem, 8vw, 7rem)", fontWeight: 900, lineHeight: 1 }}>
              1954
            </span>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "100%", opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-px bg-gradient-to-r from-transparent via-red-600 to-transparent mx-auto mb-6"
          />

          {/* Name */}
          <motion.h2
            initial={{ opacity: 0, y: 20, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, y: 0, letterSpacing: "0.2em" }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-white mb-2"
            style={{ fontSize: "clamp(1rem, 2vw, 1.3rem)", fontWeight: 400, textTransform: "uppercase" }}
          >
            Leon Festinger
          </motion.h2>

          {/* Theory Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="text-white"
            style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.2 }}
          >
            Social Comparison{" "}
            <motion.span
              className="text-red-600 inline-block"
              animate={{ textShadow: ["0 0 0px rgba(220,38,38,0)", "0 0 20px rgba(220,38,38,0.4)", "0 0 0px rgba(220,38,38,0)"] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
            >
              Theory
            </motion.span>
          </motion.h1>

          {/* Explanation */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.6, type: "spring" }}
            className="mt-8 mx-auto"
          >
            <motion.div
              className="bg-white/5 border border-white/10 rounded-xl px-8 py-5 inline-block backdrop-blur-sm"
              whileHover={{ borderColor: "rgba(220,38,38,0.3)", scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-white/70" style={{ fontSize: "clamp(0.9rem, 1.5vw, 1.15rem)" }}>
                We evaluate ourselves by{" "}
                <motion.span
                  className="text-red-400 inline-block"
                  style={{ fontWeight: 600 }}
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  comparing
                </motion.span>{" "}
                with others.
              </p>
            </motion.div>
          </motion.div>

          {/* Comparison arrows animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.5 }}
            className="flex items-center justify-center gap-6 mt-8"
          >
            <motion.div
              animate={{ x: [-10, 0, -10], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-red-600" style={{ fontSize: "2rem" }}
            >
              ←
            </motion.div>
            <div className="flex gap-4">
              <motion.div
                className="w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center text-white"
                style={{ fontSize: "1.2rem" }}
                animate={{ boxShadow: ["0 0 0px rgba(255,255,255,0)", "0 0 15px rgba(255,255,255,0.1)", "0 0 0px rgba(255,255,255,0)"] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                👤
              </motion.div>
              <motion.div
                className="w-12 h-12 rounded-full border-2 border-red-600/50 flex items-center justify-center text-white"
                style={{ fontSize: "1.2rem" }}
                animate={{ boxShadow: ["0 0 0px rgba(220,38,38,0)", "0 0 15px rgba(220,38,38,0.3)", "0 0 0px rgba(220,38,38,0)"] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              >
                👥
              </motion.div>
            </div>
            <motion.div
              animate={{ x: [10, 0, 10], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-red-600" style={{ fontSize: "2rem" }}
            >
              →
            </motion.div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
