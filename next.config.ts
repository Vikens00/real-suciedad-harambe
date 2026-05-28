import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Permite SVG locales y cualquier imagen que pongas en /public
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // Añade aquí dominios externos si subes fotos a un CDN
    remotePatterns: [],
  },
};

export default nextConfig;
