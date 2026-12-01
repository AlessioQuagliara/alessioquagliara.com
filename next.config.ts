import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.0.142"],
  images: {
    // Serve AVIF quando il browser lo supporta, con fallback a WebP.
    // next/image negozia il formato in automatico via header Accept.
    formats: ["image/avif", "image/webp"],
  },
  // Le vecchie pagine ora sono sezioni della home.
  async redirects() {
    return [
      { source: "/about", destination: "/#chi-sono", permanent: true },
      { source: "/formazione", destination: "/#esperienza", permanent: true },
      { source: "/contact", destination: "/#contatti", permanent: true },
      { source: "/projects", destination: "/#progetti", permanent: true },
      // Vecchie landing servizi, rimosse: confluiscono nella nuova pagina servizi.
      ...["/it/automazioni-freelance", "/it/automazione-ai-pmi-industriali", "/it/sviluppo-web-app-saas"].map(
        (source) => ({ source, destination: "/sviluppo-web-app-automazioni", permanent: true })
      ),
      ...["/en/automation-for-freelancers", "/en/industrial-ai-automation", "/en/saas-web-app-development"].map(
        (source) => ({ source, destination: "/sviluppo-web-app-automazioni?lang=en", permanent: true })
      ),
    ];
  },
};

export default nextConfig;
