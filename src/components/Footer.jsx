// src/components/Footer.js
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative border-t border-white/10 bg-[#0F0F0F] text-white"
      aria-label="Site footer"
    >
      {/* very subtle background wash (kept dark) */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(600px_300px_at_15%_20%,rgba(124,58,237,0.08),transparent_70%),radial-gradient(600px_300px_at_85%_80%,rgba(34,211,238,0.08),transparent_70%)]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="inline-flex items-center gap-2">
              <div className="size-9 rounded-xl p-[2px] bg-gradient-to-br from-violet-500 to-cyan-400">
                <div className="size-full rounded-[10px] bg-[#0F0F0F] grid place-content-center text-[11px] font-semibold tracking-tight">
                  GIA
                </div>
              </div>
              <span className="text-base font-semibold tracking-tight">
                Global IELTS Academy
              </span>
            </div>
            <p className="mt-4 text-sm text-white/70 leading-relaxed max-w-xs">
              Modern IELTS prep with AI feedback, live practice, and analytics.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white/90">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {[
                { href: "#home", label: "Home" },
                { href: "#features", label: "Features" },
                { href: "#testimonials", label: "Testimonials" },
                { href: "#contact", label: "Contact" },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="relative inline-block transition-colors hover:text-white"
                  >
                    {l.label}
                    {/* clean, professional underline on hover */}
                    <span className="block h-[2px] w-0 bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + CTA */}
          <div>
            <h4 className="text-sm font-semibold text-white/90">Contact</h4>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <Phone className="size-4 text-cyan-400" /> +91 8008328313
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-cyan-400" /> tanushchandhra.vyogi@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 text-cyan-400" />  Hyderabad
              </li>
            </ul>

            {/* CTA — subtle neon, not flashy */}
            <a
              href="#get-started"
              className="mt-5 inline-flex items-center justify-center rounded-xl px-5 py-2 text-sm font-semibold
                         text-white bg-gradient-to-r from-violet-600 to-cyan-500
                         shadow-[0_0_18px_rgba(34,211,238,0.25)]
                         hover:shadow-[0_0_24px_rgba(124,58,237,0.35)]
                         hover:-translate-y-[2px] transition-all duration-300"
            >
              Book a Free Demo
            </a>
            {/* tiny helper text for trust */}
            <p className="mt-2 text-[11px] text-white/50">No credit card required</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/5 text-center text-xs text-white/50">
          © {year} Global IELTS Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
