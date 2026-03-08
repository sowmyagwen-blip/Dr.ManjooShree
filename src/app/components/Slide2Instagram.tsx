import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Heart, MessageCircle, Send, Bookmark, Play } from "lucide-react";
import { AmbientBackground } from "./AmbientBackground";

const REEL_EMBED_URL = "https://www.instagram.com/reel/DCCCybmSHgd/embed/";

function CountUp({ isActive, target }: { isActive: boolean; target: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) { setCount(0); return; }
    const duration = 2000;
    const startTime = Date.now();
    const step = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    const timer = setTimeout(() => requestAnimationFrame(step), 1000);
    return () => clearTimeout(timer);
  }, [isActive, target]);

  return <>{count.toLocaleString("en-IN")}</>;
}

export function Slide2Instagram({ isActive }: { isActive: boolean }) {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  return (
    <div className="w-full h-full bg-black flex items-center justify-center px-4 relative overflow-hidden">
      <AmbientBackground variant="red" />
      {isActive && (
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 relative z-10 max-w-5xl w-full">
          {/* Instagram Reel Embed */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotateY: -15 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="relative w-full max-w-[350px] flex-shrink-0"
          >
            {/* Glow behind the embed */}
            <motion.div
              className="absolute -inset-4 rounded-3xl"
              style={{ background: "radial-gradient(ellipse, rgba(220,38,38,0.15) 0%, transparent 70%)" }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            <div className="relative bg-black border border-white/15 rounded-2xl overflow-hidden shadow-2xl shadow-red-900/20">
              {/* Loading state */}
              {!iframeLoaded && (
                <div className="aspect-[9/16] max-h-[480px] flex flex-col items-center justify-center bg-gradient-to-br from-black to-red-950/20">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="w-8 h-8 border-2 border-white/20 border-t-red-600 rounded-full mb-3"
                  />
                  <p className="text-white/40" style={{ fontSize: "0.75rem" }}>Loading Reel...</p>
                </div>
              )}

              {/* Actual Instagram embed iframe */}
              <iframe
                src={REEL_EMBED_URL}
                className={`w-full aspect-[9/16] max-h-[480px] border-0 ${iframeLoaded ? "block" : "hidden"}`}
                allowFullScreen
                scrolling="no"
                onLoad={() => setIframeLoaded(true)}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                title="Instagram Reel"
              />
            </div>
          </motion.div>

          {/* Stats & Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col items-start gap-5 text-left"
          >
            {/* Viral badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8, type: "spring" }}
              className="flex items-center gap-2 bg-red-600/15 border border-red-600/30 px-4 py-2 rounded-full"
            >
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
              >
                <Play className="w-4 h-4 text-red-500 fill-red-500" />
              </motion.div>
              <span className="text-red-400" style={{ fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.1em" }}>VIRAL REEL</span>
            </motion.div>

            {/* View counter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <p className="text-white/40 uppercase tracking-[0.15em]" style={{ fontSize: "0.7rem" }}>Total Views</p>
              <p className="text-white tabular-nums" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", fontWeight: 800, lineHeight: 1.1 }}>
                <CountUp isActive={isActive} target={10000000} />
              </p>
              <p className="text-red-500 mt-1" style={{ fontSize: "0.85rem", fontWeight: 600 }}>1 Crore+ 🎉</p>
            </motion.div>

            {/* Engagement stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.5 }}
              className="flex gap-5 mt-2"
            >
              {[
                { icon: <Heart className="w-5 h-5 text-red-500 fill-red-500" />, label: "2.47L" },
                { icon: <MessageCircle className="w-5 h-5 text-white/60" />, label: "18.2K" },
                { icon: <Send className="w-5 h-5 text-white/60" />, label: "42.8K" },
                { icon: <Bookmark className="w-5 h-5 text-white/60" />, label: "8.1K" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.5 + i * 0.1, type: "spring" }}
                  className="flex flex-col items-center gap-1"
                >
                  {stat.icon}
                  <span className="text-white/50" style={{ fontSize: "0.7rem", fontWeight: 600 }}>{stat.label}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Caption */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 1.8, duration: 0.6 }}
              className="text-white/40 max-w-[280px]"
              style={{ fontSize: "0.8rem", lineHeight: 1.5 }}
            >
              "When your reel breaks the internet... but the comments break you." 💔
            </motion.p>
          </motion.div>
        </div>
      )}
    </div>
  );
}
