// src/components/Testimonials.jsx
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";

const testimonials = [
  {
    name: "Aarav Mehta",
    role: "IELTS 8.0 Band",
    feedback:
      "The AI band predictor was a game-changer! I improved my speaking confidence in just weeks.",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Sophia Chen",
    role: "IELTS 7.5 Band",
    feedback:
      "Mock tests felt like the real exam. The analytics showed me exactly where to improve.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "David Johnson",
    role: "IELTS 8.5 Band",
    feedback:
      "Personalized feedback made my prep focused. I saved months of trial and error.",
    img: "https://randomuser.me/api/portraits/men/22.jpg",
  },
  {
    name: "Priya Sharma",
    role: "IELTS 7.0 Band",
    feedback:
      "The resources and flexible classes fit perfectly into my busy schedule. Highly recommend!",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

export function Testimonials() {
  const controls = useAnimation();

  // Infinite scroll animation
  useEffect(() => {
    controls.start({
      x: ["0%", "-100%"],
      transition: { repeat: Infinity, duration: 28, ease: "linear" },
    });
  }, [controls]);

  return (
    <section
      id="testimonials"
      className="relative py-24 md:py-32 overflow-hidden 
                 bg-gradient-to-br from-[#0F0F1A] via-[#1A1A2E] to-[#0F0F1A]"
    >
      {/* Background washes */}
      <div className="absolute inset-0 -z-10 
                      bg-[radial-gradient(800px_400px_at_20%_30%,rgba(124,58,237,0.12),transparent_70%),radial-gradient(800px_400px_at_80%_70%,rgba(34,211,238,0.12),transparent_70%)]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2
  className="text-3xl md:text-5xl font-extrabold leading-relaxed tracking-wide 
             bg-clip-text text-transparent animate-gradient-x 
             bg-[linear-gradient(90deg,#6C63FF,#00E5FF,#FF3DAB)] 
             bg-[length:200%_auto]"
  style={{ fontFamily: "'Clash Display', sans-serif" }}
>
What Our Students Say
</h2>

          <p
            className="mt-6 text-gray-400 text-lg md:text-xl 
                       tracking-wide leading-relaxed"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Real feedback from learners who achieved their dream scores.
          </p>
          <div className="mt-6 h-1 w-24 mx-auto rounded-full 
                          bg-gradient-to-r from-violet-500 via-pink-400 to-cyan-400" />
        </div>

        {/* Carousel */}
        <div className="mt-16 relative w-full overflow-hidden">
          <motion.div className="flex gap-8" animate={controls}>
            {[...testimonials, ...testimonials].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5 }}
                className="min-w-[280px] max-w-sm flex-shrink-0 rounded-3xl 
                           bg-white/5 backdrop-blur-md border border-white/10 p-6
                           shadow-[0_6px_20px_rgba(2,6,23,0.25)]"
              >
                <p className="text-gray-200 leading-relaxed">{t.feedback}</p>
                <div className="mt-6 flex items-center gap-4">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-12 h-12 rounded-full border border-white/20"
                  />
                  <div>
                    <h3 className="font-semibold text-white">{t.name}</h3>
                    <p className="text-sm text-gray-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
