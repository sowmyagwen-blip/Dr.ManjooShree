import { motion } from "motion/react";
import { AmbientBackground } from "./AmbientBackground";

export function Slide8Closing({ isActive }: { isActive: boolean }) {
  return (
    <div className="w-full h-full bg-black flex flex-col items-center justify-center px-8 relative overflow-hidden">
      <AmbientBackground variant="red" />
      {isActive && (
        <div className="text-center relative z-10">
          {/* Top glow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="absolute -top-32 left-1/2 -translate-x-1/2 w-[400px] h-[150px] rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(220,38,38,0.1) 0%, transparent 70%)" }}
          />

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ duration: 0.6 }}
            className="h-1 bg-red-600 mx-auto mb-10"
          />

          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-white"
            style={{ fontSize: "clamp(1.8rem, 5vw, 4rem)", fontWeight: 700, lineHeight: 1.15 }}
          >
            You are not your{" "}
            <motion.span
              initial={{ color: "#ffffff" }}
              animate={{
                color: "#dc2626",
                textShadow: ["0 0 0px rgba(220,38,38,0)", "0 0 25px rgba(220,38,38,0.4)"],
              }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              likes
            </motion.span>
            .
          </motion.h1>

          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-white mt-2"
            style={{ fontSize: "clamp(1.8rem, 5vw, 4rem)", fontWeight: 700, lineHeight: 1.15 }}
          >
            You are your{" "}
            <motion.span
              initial={{ color: "#ffffff" }}
              animate={{
                color: "#dc2626",
                textShadow: ["0 0 0px rgba(220,38,38,0)", "0 0 25px rgba(220,38,38,0.4)"],
              }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              life
            </motion.span>
            .
          </motion.h1>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="h-1 bg-red-600 mx-auto mt-10 mb-10"
          />

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 1 }}
            className="mt-4"
          >
            <motion.p
              className="text-white/50"
              style={{ fontSize: "clamp(0.9rem, 1.5vw, 1.15rem)", fontStyle: "italic" }}
              animate={{ opacity: [0.4, 0.6, 0.4] }}
              transition={{ duration: 4, repeat: Infinity, delay: 3 }}
            >
              Go, Live your life unfiltered.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 2.8, duration: 0.6 }}
              className="text-red-600 mt-6"
              style={{ fontSize: "clamp(1rem, 2vw, 1.4rem)", fontWeight: 700, letterSpacing: "0.05em" }}
            >
              — Dr Manjoo Shree
            </motion.p>
          </motion.div>

          {/* Heartbeat */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.5, duration: 0.5 }}
            className="mt-12"
          >
            <motion.span
              animate={{ scale: [1, 1.3, 1, 1.3, 1] }}
              transition={{
                repeat: Infinity,
                duration: 1.2,
                times: [0, 0.15, 0.3, 0.45, 0.6],
                ease: "easeInOut",
              }}
              className="inline-block"
              style={{
                fontSize: "1.5rem",
                filter: "drop-shadow(0 0 8px rgba(220,38,38,0.5))",
              }}
            >
              ❤️
            </motion.span>
          </motion.div>
        </div>
      )}
    </div>
  );
}
