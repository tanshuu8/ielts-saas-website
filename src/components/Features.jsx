// src/components/Features.jsx
import { motion } from "framer-motion";
import {
  Mic2,
  ClipboardCheck,
  Cpu,
  Clock,
  CheckCircle2,
  BookOpen,
} from "lucide-react";

export function Features() {
  const items = [
    { icon: Mic2, title: "Speaking Practice", desc: "Live rooms, mentor feedback, and recordings for fluency." },
    { icon: ClipboardCheck, title: "Mock Tests", desc: "Timed tests with band-wise analytics and instant reports." },
    { icon: Cpu, title: "AI Band Predictor", desc: "Instant scoring for speaking & writing with IELTS rubrics." },
    { icon: Clock, title: "Flexible Classes", desc: "Online sessions designed to fit your daily schedule." },
    { icon: CheckCircle2, title: "Personalized Feedback", desc: "Tailored plans to fix weak areas quickly and effectively." },
    { icon: BookOpen, title: "Study Resources", desc: "Curated materials, practice sets, and vocabulary boosters." },
  ];

  const ease = [0.22, 1, 0.36, 1];

  return (
    <section
      id="features"
      className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-[#0F0F1A] via-[#1A1A2E] to-[#0F0F1A]"
    >
      {/* glowing radial washes */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(800px_400px_at_15%_25%,rgba(124,58,237,0.15),transparent_70%),radial-gradient(800px_400px_at_85%_75%,rgba(34,211,238,0.15),transparent_70%)]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Intro Header */}
        <motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, ease }}
  viewport={{ once: true, amount: 0.6 }}
  className="mx-auto max-w-3xl text-center"
>
 <h2
  className="text-3xl md:text-5xl font-extrabold leading-relaxed tracking-wide 
             bg-clip-text text-transparent animate-gradient-x 
             bg-[linear-gradient(90deg,#6C63FF,#00E5FF,#FF3DAB)] 
             bg-[length:200%_auto]"
  style={{ fontFamily: "'Clash Display', sans-serif" }}
>
  Your Complete IELTS Preparation Toolkit
</h2>


  <p
    className="mt-8 text-gray-400 text-lg md:text-xl tracking-wide leading-relaxed"
    style={{ fontFamily: "'DM Sans', sans-serif" }}
  >
    Smart tools, live classes, and actionable feedback — designed to help you
    confidently achieve your target band.
  </p>

  {/* Gradient underline for style consistency */}
  <div className="mt-6 h-1" />

</motion.div>


        {/* Grid */}
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
             <motion.article
  key={item.title}
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.4 }}
  transition={{ duration: 0.7, delay: i * 0.12, ease }}
  className="group relative rounded-3xl bg-white/5 backdrop-blur-lg p-8
             border border-white/10 shadow-lg transition-all duration-500
             hover:shadow-[0_0_20px_rgba(124,58,237,0.4)]
             hover:scale-[1.03] cursor-pointer overflow-hidden"
>
  {/* Softer Glow Overlay */}
  <div className="absolute inset-0 rounded-3xl pointer-events-none
                  bg-gradient-to-br from-violet-500/15 via-cyan-400/15 to-pink-400/15
                  opacity-0 group-hover:opacity-50 blur-2xl transition-opacity duration-500" />

  {/* Icon */}
  <div className="relative size-14 grid place-content-center rounded-xl
                  bg-gradient-to-br from-violet-500 to-cyan-400 text-white
                  shadow-[0_0_12px_rgba(124,58,237,0.4)]
                  transition-transform duration-500 group-hover:scale-110">
    <Icon className="size-6" aria-hidden="true" />
  </div>

  {/* Title */}
  <h3
    className="relative mt-6 text-lg md:text-xl font-bold text-white
               transition-all duration-400 group-hover:text-cyan-300"
    style={{ fontFamily: "'Clash Display', sans-serif" }}
  >
    {item.title}
  </h3>

  {/* Description */}
  <p
    className="relative mt-3 text-sm md:text-base text-gray-300 leading-relaxed
                group-hover:text-white font-medium"
    style={{ fontFamily: "'DM Sans', sans-serif" }}
  >
    {item.desc}
  </p>

  {/* CTA - simple gradient text, no wavy underline */}
  <span
    className="relative mt-5 inline-block text-sm md:text-base font-semibold
               text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400
               group-hover:opacity-90 transition-colors duration-300"
    style={{ fontFamily: "'DM Sans', sans-serif" }}
  >
    Learn more →
  </span>
</motion.article>

            );
          })}
        </div>
      </div>
    </section>
  );
}
