// src/App.jsx
import "./index.css"; // Tailwind directives + base styles
import Navbar from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Testimonials } from "./components/Testimonials";
import { Footer } from "./components/Footer";
import { motion } from "framer-motion"; // animations for Courses

/**
 * App layout
 * - Neon SaaS dark canvas
 * - Sticky Navbar at the top
 * - Hero, Courses, Features, Testimonials, Footer
 * - Smooth scroll & consistent section spacing
 */
export default function App() {
  return (
    <div className="min-h-screen text-white font-sans bg-[#0F0F1A]">
      {/* Sticky Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="pt-16">
        {/* Hero */}
        <Hero />

        {/* ==================== COURSES ==================== */}
        <section
          id="courses"
          className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-[#0F0F1A] via-[#1A1A2E] to-[#0F0F1A]"
        >
          {/* subtle radial background */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(800px_400px_at_20%_20%,rgba(124,58,237,0.12),transparent_70%),radial-gradient(800px_400px_at_80%_80%,rgba(34,211,238,0.12),transparent_70%)]" />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center relative">
           {/* Heading */}
<h2
  className="text-3xl md:text-5xl font-extrabold tracking-tight 
             bg-clip-text text-transparent animate-gradient-x 
             bg-[linear-gradient(90deg,#6C63FF,#00E5FF,#FF3DAB)] 
             bg-[length:200%_auto]"
  style={{ fontFamily: "'Clash Display', sans-serif" }}
>
  Our Courses
</h2>

<p
  className="mt-6 text-gray-400 text-lg md:text-xl tracking-wide font-light"
  style={{ fontFamily: "'Clash Display', sans-serif" }}
>
  Tailored programs designed to take you from foundation to band 8+.
</p>

           <div className="mt-6 h-1" />


            {/* Cards */}
            <div className="mt-16 grid gap-10 md:grid-cols-3">
              {[
                {
                  title: "IELTS Foundation",
                  desc: "Basics of Listening, Reading, Writing, Speaking — perfect for beginners.",
                },
                {
                  title: "Band 7+ Accelerator",
                  desc: "Intensive plan with timed mocks, AI feedback, and mentor reviews.",
                },
                {
                  title: "Speaking Pro Labs",
                  desc: "Daily speaking rooms, band descriptors training, fluency drills.",
                },
              ].map((c, i) => (
                <motion.article
                  key={c.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="group relative rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 p-8
                             shadow-lg transition-all duration-500 hover:shadow-[0_0_20px_rgba(124,58,237,0.4)]
                             hover:scale-[1.03] cursor-pointer overflow-hidden"
                >
                  {/* softer glow overlay */}
                  <div
                    className="absolute inset-0 rounded-3xl pointer-events-none
                               bg-gradient-to-br from-violet-500/15 via-cyan-400/15 to-pink-500/15
                               opacity-0 group-hover:opacity-50 blur-2xl transition-opacity duration-500"
                  />

                  <h3
                    className="relative text-2xl font-bold text-white"
                    style={{ fontFamily: "'Clash Display', sans-serif" }}
                  >
                    {c.title}
                  </h3>
                  <p className="relative mt-3 text-gray-300 text-base leading-relaxed font-medium">
                    {c.desc}
                  </p>

                  {/* ✅ blue → cyan gradient like Features' Learn more */}
                  <a
                    href="#get-started"
                    className="relative mt-6 inline-block font-semibold text-transparent bg-clip-text
                               bg-gradient-to-r from-blue-400 to-cyan-400 hover:from-cyan-300 hover:to-blue-400 transition-colors"
                  >
                    Explore →
                  </a>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
        {/* ==================== END COURSES ==================== */}

        {/* Features */}
        <Features />

        {/* Testimonials */}
        <Testimonials />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
