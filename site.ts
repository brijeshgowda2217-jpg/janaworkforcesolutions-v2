// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to update contact details, services, links, etc.
// Everything on the website reads from here.
// ─────────────────────────────────────────────────────────────

const janaLogo = "/jana-logo.jpeg";
const office1 = "/office-1.jpeg";
const office2 = "/office-2.jpeg";

export const siteConfig = {
  name: "JANA Workforce Solutions",
  shortName: "JANA",
  tagline: "Professional Workforce Solutions You Can Trust",
  logo: janaLogo,

  phoneDisplay: "+91 76194 25288",
  phoneHref: "tel:+917619425288",

  email: "janaworkforce@gmail.com",
  emailHref: "mailto:janaworkforce@gmail.com",

  whatsappHref: "https://wa.me/917619425288",

  addressLines: [
    "#14/9, 11th Cross",
    "Raghavendra Layout",
    "Padmanabhanagar",
    "Bengaluru – 560070",
    "Karnataka, India",
  ],
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "14/9, 11th Cross, Raghavendra Layout, Padmanabhanagar, Bengaluru 560070",
    ),
  mapsEmbedSrc:
    "https://www.google.com/maps?q=" +
    encodeURIComponent(
      "Raghavendra Layout, Padmanabhanagar, Bengaluru 560070",
    ) +
    "&output=embed",

  social: {
    linkedin: "#",
    facebook: "#",
    instagram: "#",
  },

  officePhotos: [
    { src: office1, alt: "JANA Workforce Solutions office reception" },
    { src: office2, alt: "JANA Workforce Solutions office lounge" },
  ],
};
