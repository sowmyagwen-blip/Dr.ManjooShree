import { motion } from "motion/react";
import { AmbientBackground } from "./AmbientBackground";

export function Slide7Elon({ isActive }: { isActive: boolean }) {
  return (
    <div className="w-full h-full bg-black flex flex-col items-center justify-center px-8 relative overflow-hidden">
      <AmbientBackground variant="minimal" />
      {isActive && (
        <div className="max-w-2xl w-full relative z-10">
          {/* Date */}
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 0.4, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-white/40 mb-6"
            style={{ fontSize: "0.85rem", letterSpacing: "0.1em" }}
          >
            5th February, 2025
          </motion.p>

          {/* Tweet Card */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
            className="bg-white/5 border border-white/15 rounded-2xl p-6 md:p-8 relative overflow-hidden"
          >
            {/* Subtle shimmer */}
            <motion.div
              className="absolute inset-0"
              style={{ background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.02) 50%, transparent 60%)" }}
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1, ease: "easeInOut" }}
            />

            {/* Header */}
            <div className="flex items-center gap-3 mb-5 relative">
              <motion.div
                className="w-12 h-12 rounded-full bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center"
                style={{ fontSize: "1.5rem" }}
                animate={{ boxShadow: ["0 0 0px rgba(255,255,255,0)", "0 0 15px rgba(255,255,255,0.08)", "0 0 0px rgba(255,255,255,0)"] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                𝕏
              </motion.div>
              <div>
                <p className="text-white" style={{ fontSize: "1rem", fontWeight: 700 }}>Elon Musk</p>
                <p className="text-white/40" style={{ fontSize: "0.8rem" }}>@elonmusk</p>
              </div>
              <div className="ml-auto">
                <span className="text-blue-400" style={{ fontSize: "1.5rem" }}>𝕏</span>
              </div>
            </div>

            {/* Tweet content */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-white mb-6 relative"
              style={{ fontSize: "clamp(1.2rem, 3vw, 2rem)", fontWeight: 400, lineHeight: 1.5 }}
            >
              I am{" "}
              <motion.span
                initial={{ color: "#ffffff" }}
                animate={{
                  color: "#dc2626",
                  textShadow: ["0 0 0px rgba(220,38,38,0)", "0 0 30px rgba(220,38,38,0.5)", "0 0 15px rgba(220,38,38,0.3)"],
                }}
                transition={{ delay: 1.5, duration: 0.8 }}
                style={{ fontWeight: 800 }}
              >
                UNHAPPY
              </motion.span>
              .
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 0.5 }}
              className="border-t border-white/10 pt-4 flex gap-6"
            >
              {["💬 24.5K", "🔄 18.2K", "❤️ 142K", "📊 28M"].map((stat, i) => (
                <motion.span
                  key={i}
                  className="text-white/30"
                  style={{ fontSize: "0.8rem" }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.2 + i * 0.1, duration: 0.3 }}
                >
                  {stat}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Point */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 0.6 }}
            className="mt-8 text-center"
          >
            <motion.p
              className="text-white/30 mt-2"
              style={{ fontSize: "0.85rem" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              transition={{ delay: 3, duration: 0.5 }}
            >
              Validation never fills the void.
            </motion.p>
          </motion.div>
        </div>
      )}
    </div>
  );
}