import { Phone, Mail, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";
import { siteConfig } from "@/config/site";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: Facebook, href: siteConfig.social.facebook, label: "Facebook" },
  { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
];

export function Footer() {
  return (
    <footer className="bg-navy-deep text-navy-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={siteConfig.logo}
                alt={`${siteConfig.name} logo`}
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 shrink-0 rounded-md object-cover"
              />
              <div className="leading-tight">
                <span className="block font-display text-lg tracking-wide">
                  JANA
                </span>
                <span className="block text-[0.65rem] font-medium uppercase tracking-[0.2em] text-navy-foreground/60">
                  Workforce Solutions
                </span>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-navy-foreground/60">
              Talent. Connectivity. Future. Professional workforce and facility
              management services across Bengaluru.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-navy-foreground/15 text-navy-foreground/70 transition-all duration-300 hover:border-gold/50 hover:text-gold-light"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.25em] text-gold-light">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-navy-foreground/65 transition-colors hover:text-gold-light"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.25em] text-gold-light">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-3 text-navy-foreground/65 transition-colors hover:text-gold-light"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="flex items-center gap-3 text-navy-foreground/65 transition-colors hover:text-gold-light"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-[0.25em] text-gold-light">
              Address
            </h3>
            <a
              href={siteConfig.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex gap-3 text-sm leading-relaxed text-navy-foreground/65 transition-colors hover:text-gold-light"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <address className="not-italic">
                {siteConfig.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-navy-foreground/10 pt-8 text-xs text-navy-foreground/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-gold-light">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-gold-light">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
