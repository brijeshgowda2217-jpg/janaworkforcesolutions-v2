import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-hero"
    >
      {/* Ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[28rem] w-[28rem] rounded-full bg-navy-foreground/5 blur-3xl"
      />
      {/* Fine grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-32 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy-foreground/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">
            {siteConfig.tagline}
          </span>

          <h1 className="text-4xl leading-[1.12] text-navy-foreground sm:text-5xl lg:text-6xl">
            Building Reliable Teams.
            <br />
            <span className="text-gradient-gold">Empowering Businesses.</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-navy-foreground/75 sm:text-lg"
          >
            JANA Workforce Solutions provides professional workforce, manpower
            and facility management services across Bengaluru.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-gradient-gold px-7 py-3.5 text-sm font-semibold tracking-wide text-gold-foreground shadow-gold transition-all duration-300 hover:scale-[1.04] hover:brightness-105"
            >
              <Phone className="h-4 w-4" />
              Contact Us
            </a>
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-dark inline-flex items-center gap-2 rounded-md px-7 py-3.5 text-sm font-semibold tracking-wide text-navy-foreground transition-all duration-300 hover:scale-[1.04] hover:border-gold/50"
            >
              <MessageCircle className="h-4 w-4 text-whatsapp" />
              WhatsApp Us
            </a>
          </motion.div>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-20 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-lg border border-navy-foreground/10"
        >
          {[
            ["9+", "Service Verticals"],
            ["100%", "Verified Personnel"],
            ["24/7", "Client Support"],
          ].map(([value, label]) => (
            <div key={label} className="glass-dark px-4 py-5 text-center">
              <div className="font-display text-2xl text-gold-light sm:text-3xl">
                {value}
              </div>
              <div className="mt-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-navy-foreground/60 sm:text-xs">
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
