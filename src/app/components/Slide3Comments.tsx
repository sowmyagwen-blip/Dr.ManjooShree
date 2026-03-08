import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AmbientBackground } from "./AmbientBackground";

interface Comment {
  id: number;
  user: string;
  text: string;
  time: string;
  negative?: boolean;
}

const COMMENTS: Comment[] = [
  // Positive comments (background, subtle)
  { id: 1, user: "wellness_warrior", text: "This is so powerful, Dr. Shree! 🙌", time: "1m" },
  { id: 2, user: "mindful_maya", text: "Everyone needs to hear this 💯", time: "3m" },
  // Negative (highlighted)
  { id: 3, user: "random_user_42", text: "How is she called a doctor? 🤔", time: "2h", negative: true },
  // Positive
  { id: 4, user: "healing_heart", text: "You changed my perspective on self-worth ❤️", time: "5m" },
  { id: 5, user: "calm_soul_22", text: "Shared this with my whole family!", time: "8m" },
  // Negative (highlighted)
  { id: 6, user: "troll_king_99", text: "Boss Babe in a Skirt? 😎", time: "1h", negative: true },
  // Positive
  { id: 7, user: "grateful_gina", text: "Finally someone saying the truth 🔥", time: "12m" },
  { id: 8, user: "inspired_isha", text: "Best reel I've seen all year!", time: "15m" },
  // Negative (highlighted)
  { id: 9, user: "keyboard_warrior", text: "Must be nice being famous for nothing", time: "4h", negative: true },
  // Positive
  { id: 10, user: "peace_seeker", text: "This hit different. Thank you 🙏", time: "20m" },
  // Negative (highlighted)
  { id: 11, user: "hater_007", text: "This is what psychology has come to? 🙄", time: "5h", negative: true },
  // Positive
  { id: 12, user: "happy_human", text: "My therapist recommended your page!", time: "25m" },
  { id: 13, user: "self_love_sam", text: "Needed this reminder today 💪", time: "30m" },
  // Negative (highlighted)
  { id: 14, user: "skeptic_sam", text: "1 crore views doesn't make you legit", time: "2h", negative: true },
  // Positive
  { id: 15, user: "kind_karen", text: "You're doing amazing work, keep going!", time: "35m" },
  // Negative (highlighted)
  { id: 16, user: "shade_thrower", text: "Influencer ≠ Doctor 🤷", time: "6h", negative: true },
  // Positive
  { id: 17, user: "bright_mind", text: "This is real psychology in action ✨", time: "40m" },
  { id: 18, user: "love_life_lee", text: "Subscribed! Your content is gold 🌟", time: "45m" },
];

export function Slide3Comments({ isActive }: { isActive: boolean }) {
  const [visibleComments, setVisibleComments] = useState<number[]>([]);
  const [viewCount, setViewCount] = useState(9847231);

  useEffect(() => {
    if (!isActive) {
      setVisibleComments([]);
      setViewCount(9847231);
      return;
    }

    const viewInterval = setInterval(() => {
      setViewCount((prev) => prev + Math.floor(Math.random() * 47) + 3);
    }, 200);

    const timers: ReturnType<typeof setTimeout>[] = [];
    COMMENTS.forEach((comment, i) => {
      timers.push(
        setTimeout(() => {
          setVisibleComments((prev) => [...prev, comment.id]);
        }, 400 + i * 300)
      );
    });

    return () => {
      clearInterval(viewInterval);
      timers.forEach(clearTimeout);
    };
  }, [isActive]);

  return (
    <div className="w-full h-full bg-black flex flex-col items-center justify-center px-4 overflow-hidden relative">
      <AmbientBackground variant="default" />
      {isActive && (
        <>
          {/* View Counter */}
          <motion.div
            initial={{ opacity: 0, y: -30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6 }}
            className="mb-8 text-center relative z-10"
          >
            <p className="text-white/40 uppercase tracking-[0.2em]" style={{ fontSize: "0.75rem" }}>Live Views</p>
            <motion.p
              className="text-white tabular-nums"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800 }}
              animate={{ textShadow: ["0 0 30px rgba(255,255,255,0)", "0 0 30px rgba(255,255,255,0.1)", "0 0 30px rgba(255,255,255,0)"] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {viewCount.toLocaleString("en-IN")}
            </motion.p>
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="flex items-center justify-center gap-2 mt-1"
            >
              <motion.div
                className="w-2 h-2 rounded-full bg-red-600"
                animate={{ boxShadow: ["0 0 0px rgba(220,38,38,0.5)", "0 0 10px rgba(220,38,38,0.8)", "0 0 0px rgba(220,38,38,0.5)"] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              />
              <span className="text-red-500" style={{ fontSize: "0.75rem", fontWeight: 600 }}>LIVE</span>
            </motion.div>
          </motion.div>

          {/* Comments */}
          <div className="w-full max-w-lg space-y-2.5 max-h-[60vh] overflow-hidden relative z-10">
            <AnimatePresence>
              {COMMENTS.filter((c) => visibleComments.includes(c.id)).map((comment, idx) => (
                <motion.div
                  key={comment.id}
                  initial={{
                    opacity: 0,
                    x: idx % 2 === 0 ? 300 : -300,
                    y: -20,
                    rotate: (idx % 2 === 0 ? 1 : -1) * (Math.random() * 6 + 2),
                    scale: 0.8,
                  }}
                  animate={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
                  transition={{ type: "spring", damping: 18, stiffness: 180 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className={`px-4 py-3 rounded-xl border backdrop-blur-sm cursor-default ${
                    comment.negative
                      ? "bg-red-600/20 border-red-600 shadow-lg shadow-red-600/20"
                      : "bg-white/[0.03] border-white/[0.06]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={comment.negative ? "text-red-400/60" : "text-white/25"}
                      style={{ fontSize: "0.75rem" }}
                    >
                      @{comment.user}
                    </span>
                    <span className={comment.negative ? "text-red-400/30" : "text-white/15"} style={{ fontSize: "0.65rem" }}>
                      {comment.time}
                    </span>
                  </div>
                  <p
                    className={comment.negative ? "text-red-400" : "text-white/40"}
                    style={{ fontSize: "0.9rem", fontWeight: comment.negative ? 700 : 400 }}
                  >
                    {comment.text}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </>
      )}
    </div>
  );
}
