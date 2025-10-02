// src/components/Hero.jsx
import { useEffect, useState } from "react";
import { motion, useReducedMotion, useAnimationControls } from "framer-motion";

export function Hero() {
  const sysReduce = useReducedMotion();
  const [reduceMotion, setReduceMotion] = useState(false);

  // 🔁 NEW: replay trigger for the metrics bars
  const [runId, setRunId] = useState(0);

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [spot, setSpot] = useState({ x: 50, y: 50 });
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(sysReduce || !!mq?.matches);
    update();
    mq?.addEventListener?.("change", update);
    return () => mq?.removeEventListener?.("change", update);
  }, [sysReduce]);

  const metrics = [
    { label: "Listening Accuracy", score: 7.5 },
    { label: "Speaking Fluency", score: 8.0 },
    { label: "Reading Speed", score: 7.0 },
    { label: "Writing Coherence", score: 7.5 },
  ];

  function handleMove(e) {
    if (reduceMotion) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setSpot({ x, y });
  }

  function handleClick(e) {
    if (reduceMotion) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const id = Math.random().toString(36).slice(2);
    setRipples((rs) => [...rs, { id, x, y }]);
    setTimeout(() => setRipples((rs) => rs.filter((r) => r.id !== id)), 900);
  }

  function handleCardTilt(e) {
    if (reduceMotion) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    const rx = (y / r.height) * -8;
    const ry = (x / r.width) * 8;
    setTilt({ rx, ry });
  }

  // 🔁 NEW: replay progress bar animations
  function replayBars() {
    if (reduceMotion) return;
    setRunId((n) => n + 1);
  }

  return (
    <section
      id="home"
      className="relative isolate min-h-[88vh] grid place-items-center overflow-hidden bg-gradient-to-br from-darkStart to-darkEnd"
      onMouseMove={handleMove}
      onClick={handleClick}
    >
      {/* Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-[background] duration-200"
        style={{
          background: `radial-gradient(500px 500px at ${spot.x}% ${spot.y}%, rgba(108,99,255,0.25), transparent 60%)`,
        }}
      />

      {/* Background washes */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_600px_at_10%_20%,rgba(108,99,255,0.1),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1000px_500px_at_90%_70%,rgba(0,229,255,0.1),transparent_60%)]" />

      {/* Click ripples */}
      {!reduceMotion &&
        ripples.map((r) => (
          <motion.span
            key={r.id}
            className="pointer-events-none absolute rounded-full"
            initial={{ opacity: 0.35, scale: 0 }}
            animate={{ opacity: 0, scale: 3.2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{
              left: r.x - 200,
              top: r.y - 200,
              width: 400,
              height: 400,
              background:
                "radial-gradient(circle, rgba(108,99,255,0.35) 0%, rgba(108,99,255,0.18) 40%, transparent 70%)",
            }}
          />
        ))}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.6 }}
          >
            <h1 className="font-clash text-4xl md:text-6xl font-extrabold leading-tight tracking-tight text-white">
              Master IELTS with{" "}
              <span className="block bg-clip-text text-transparent animate-gradient-x bg-[linear-gradient(90deg,#6C63FF,#00E5FF,#FF3DAB)] bg-[length:200%_auto]">
                AI-Powered Coaching
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base md:text-lg text-gray-300">
              Expert mentors, real-time AI feedback, and daily practice that fits your schedule. Built like a modern SaaS — fast, sleek, and effective.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {/* Get Started (animated) */}
              <motion.a
                id="get-started"
                href="#features"
                animate={
                  !reduceMotion
                    ? {
                        scale: [1, 1.03, 1.02, 1.03, 1],
                        boxShadow: [
                          "0 0 14px rgba(108,99,255,0.45)",
                          "0 0 22px rgba(108,99,255,0.6)",
                          "0 0 34px rgba(0,229,255,0.55)",
                          "0 0 22px rgba(108,99,255,0.6)",
                          "0 0 14px rgba(108,99,255,0.45)",
                        ],
                      }
                    : undefined
                }
                transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}
                whileHover={
                  !reduceMotion
                    ? {
                        scale: 1.15,
                        y: -3,
                        boxShadow:
                          "0 0 55px rgba(0,229,255,0.95), 0 0 90px rgba(108,99,255,0.85)",
                      }
                    : undefined
                }
                className="relative overflow-hidden rounded-xl bg-gradient-to-r from-violet to-aqua px-6 py-3 text-sm font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet/50"
              >
                {/* animated soft glow ring */}
                <motion.span
                  aria-hidden="true"
                  className="absolute -inset-1 rounded-xl blur-xl opacity-60 pointer-events-none z-0"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(108,99,255,0.32), rgba(0,229,255,0.28), rgba(255,61,171,0.22))",
                  }}
                  initial={!reduceMotion ? { opacity: 0.55, scale: 1 } : undefined}
                  animate={
                    !reduceMotion
                      ? { opacity: [0.55, 0.18, 0.55], scale: [1, 1.03, 1] }
                      : undefined
                  }
                  transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}
                />
                <span className="relative z-10">Get Started</span>
              </motion.a>

              {/* Watch Demo */}
              <motion.a
                href="#demo"
                whileHover={!reduceMotion ? { scale: 1.05, y: -1 } : undefined}
                whileTap={!reduceMotion ? { scale: 0.95 } : undefined}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                className="rounded-xl border border-gray-300 px-6 py-3 text-sm font-medium text-gray-200 hover:bg-gray-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua/50"
              >
                Watch Demo
              </motion.a>
            </div>

            <div className="mt-6 text-xs text-gray-400">
              No credit card required • Cancel anytime
            </div>
          </motion.div>

          {/* Right Metrics Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.5 }}
            className="relative will-change-transform cursor-pointer"
            onMouseMove={handleCardTilt}
            style={
              reduceMotion
                ? undefined
                : { transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }
            }
            // 🔁 NEW: click/keyboard to replay animation
            onClick={replayBars}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && replayBars()}
            aria-label="Replay progress animation"
          >
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-violet/40 to-aqua/40 opacity-70 blur-3xl" />
            <div className="relative rounded-3xl bg-white/10 backdrop-blur-md p-6 md:p-8 ring-1 ring-gray-200/20 shadow-card hover:scale-105 hover:shadow-[0_0_40px_rgba(108,99,255,0.6)] transition-all duration-300">
              <div className="grid gap-4 text-left">
                <p className="text-sm font-medium text-gray-300">Live Progress Overview</p>
                <p className="mt-1 text-lg font-bold text-white">
                  Speaking · Listening · Reading · Writing
                </p>

                <div className="mt-4 grid gap-4">
                  {metrics.map((m, i) => {
                    const controls = useAnimationControls();
                    const [value, setValue] = useState(0);

                    useEffect(() => {
                      if (reduceMotion) {
                        setValue(m.score.toFixed(1));
                        return;
                      }

                      // reset instantly, then animate to target
                      controls.set({ width: 0 });
                      controls.start({
                        width: `${(m.score / 10) * 100}%`,
                        transition: { duration: 1.2, ease: "easeOut", delay: i * 0.15 },
                      });

                      // animate number value
                      let frame;
                      let start;
                      const duration = 1200 + i * 150;
                      function animateNum(ts) {
                        if (!start) start = ts;
                        const progress = Math.min((ts - start) / duration, 1);
                        setValue((m.score * progress).toFixed(1));
                        if (progress < 1) frame = requestAnimationFrame(animateNum);
                      }
                      frame = requestAnimationFrame(animateNum);
                      return () => frame && cancelAnimationFrame(frame);
                    }, [runId, reduceMotion]); // 🔁 re-run when replay requested

                    return (
                      <div key={m.label}>
                        <div className="flex justify-between mb-1">
                          <span className="text-xs font-semibold text-gray-200">{m.label}</span>
                          <span className="text-xs font-bold text-white">{value}</span>
                        </div>
                        {/* Spectrum Progress Bar */}
                        <div className="w-full h-2 rounded-full bg-gray-700 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={controls}
                            className="h-full bg-[linear-gradient(90deg,#6C63FF,#00E5FF,#FF3DAB)] rounded-full"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
