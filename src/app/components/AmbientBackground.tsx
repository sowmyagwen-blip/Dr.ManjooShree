import { motion } from "motion/react";

/** Floating particles + subtle glow orbs for slide backgrounds */
export function AmbientBackground({ variant = "default" }: { variant?: "default" | "red" | "minimal" }) {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 4,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-full ${variant === "red" ? "bg-red-600/20" : "bg-white/10"}`}
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: [-20, -60, -20],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Ambient glow orbs */}
      {variant !== "minimal" && (
        <>
          <motion.div
            className="absolute w-[300px] h-[300px] rounded-full"
            style={{
              background: variant === "red"
                ? "radial-gradient(circle, rgba(220,38,38,0.06) 0%, transparent 70%)"
                : "radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)",
              left: "10%",
              top: "20%",
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute w-[400px] h-[400px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(220,38,38,0.04) 0%, transparent 70%)",
              right: "5%",
              bottom: "10%",
            }}
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      {/* Subtle scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
