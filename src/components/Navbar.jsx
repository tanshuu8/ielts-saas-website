// src/components/Navbar.jsx
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#home", label: "Home" },
    { href: "#courses", label: "Courses" },
    { href: "#features", label: "Features" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 backdrop-blur-md border-b
        ${
          scrolled
            ? "bg-darkGlass/90 border-violet/40 shadow-[0_8px_24px_-10px_rgba(108,99,255,0.2)]"
            : "bg-darkGlass/60 border-transparent shadow-none"
        }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <a
            href="#home"
            className="group inline-flex items-center gap-2 font-poppins tracking-tight"
            aria-label="Global IELTS Academy home"
          >
            <div className="size-9 rounded-xl bg-gradient-to-br from-violet to-aqua p-[2px] transition-transform group-hover:rotate-6">
              <div className="size-full rounded-[10px] bg-darkGlass grid place-content-center">
                <span className="text-[10px] font-semibold text-white tracking-wide">GIA</span>
              </div>
            </div>
            <span className="text-white font-semibold text-lg">Global IELTS Academy</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="
                  relative text-sm text-gray-200 font-medium transition-all duration-300 ease-[0.22,1,0.36,1]
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua/50 rounded
                  after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0
                  after:bg-gradient-to-r from-violet to-aqua
                  after:transition-all after:duration-300 after:ease-[0.22,1,0.36,1]
                  hover:after:w-full
                  hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-violet hover:to-aqua
                  hover:scale-105 hover:drop-shadow-lg
                "
              >
                {l.label}
              </a>
            ))}

            {/* Glowing Get Started (desktop) */}
            <motion.a
              href="#get-started"
              animate={{
                scale: [1, 1.03, 1.02, 1.03, 1],
                boxShadow: [
                  "0 0 14px rgba(108,99,255,0.45)",
                  "0 0 22px rgba(108,99,255,0.6)",
                  "0 0 34px rgba(0,229,255,0.55)",
                  "0 0 22px rgba(108,99,255,0.6)",
                  "0 0 14px rgba(108,99,255,0.45)",
                ],
              }}
              transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}
              whileHover={{
                scale: 1.12,
                y: -2,
                boxShadow:
                  "0 0 55px rgba(0,229,255,0.95), 0 0 90px rgba(108,99,255,0.85)",
              }}
              className="
                relative overflow-hidden rounded-xl bg-gradient-to-r from-violet to-aqua px-4 py-2 text-sm font-medium text-white
                shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-violet/60
              "
            >
              <motion.span
                aria-hidden="true"
                className="absolute -inset-1 rounded-xl blur-xl opacity-60 pointer-events-none z-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(108,99,255,0.32), rgba(0,229,255,0.28), rgba(255,61,171,0.22))",
                }}
                animate={{
                  opacity: [0.55, 0.18, 0.55],
                  scale: [1, 1.03, 1],
                }}
                transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}
              />
              <span className="relative z-10">Get Started</span>
            </motion.a>
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-white rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua/50"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden pb-4"
            >
              <div className="flex flex-col gap-3 bg-darkGlass/90 p-4 rounded-xl shadow-lg">
                {links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="
                      w-max text-sm text-gray-200 hover:text-white font-poppins
                      transition-all duration-300 ease-[0.22,1,0.36,1]
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua/50
                      hover:scale-105 hover:drop-shadow-lg
                    "
                  >
                    {l.label}
                  </a>
                ))}

                {/* Glowing Get Started (mobile) */}
                <motion.a
                  href="#get-started"
                  onClick={() => setOpen(false)}
                  animate={{
                    scale: [1, 1.03, 1.02, 1.03, 1],
                    boxShadow: [
                      "0 0 14px rgba(108,99,255,0.45)",
                      "0 0 22px rgba(108,99,255,0.6)",
                      "0 0 34px rgba(0,229,255,0.55)",
                      "0 0 22px rgba(108,99,255,0.6)",
                      "0 0 14px rgba(108,99,255,0.45)",
                    ],
                  }}
                  transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}
                  whileHover={{
                    scale: 1.12,
                    y: -2,
                    boxShadow:
                      "0 0 55px rgba(0,229,255,0.95), 0 0 90px rgba(108,99,255,0.85)",
                  }}
                  className="
                    relative overflow-hidden w-max rounded-xl bg-gradient-to-r from-violet to-aqua px-4 py-2 text-sm font-medium text-white
                    shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-violet/60
                  "
                >
                  <motion.span
                    aria-hidden="true"
                    className="absolute -inset-1 rounded-xl blur-xl opacity-60 pointer-events-none z-0"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(108,99,255,0.32), rgba(0,229,255,0.28), rgba(255,61,171,0.22))",
                    }}
                    animate={{
                      opacity: [0.55, 0.18, 0.55],
                      scale: [1, 1.03, 1],
                    }}
                    transition={{ repeat: Infinity, duration: 3.6, ease: "easeInOut" }}
                  />
                  <span className="relative z-10">Get Started</span>
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
