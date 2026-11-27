import type { NextConfig } from "next";
import { SITE_URL } from "./src/i18n/site";

const legacyRoutes = [
  { source: "/en", destination: "/" },
  { source: "/trainly", destination: "/en/trainly" },
  { source: "/trainyl", destination: "/en/trainly" },
  { source: "/agora", destination: "/en/agora" },
];

const aliasHosts = ["tomas-garbarino.vercel.app", "www.tomasgarbarino.com"];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  experimental: { globalNotFound: true },
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      ...aliasHosts.flatMap(host => {
        const has = [{ type: "host" as const, value: host.replaceAll(".", "\\.") }];
        return [
          ...legacyRoutes.map(({ source, destination }) => ({
            source, destination: `${SITE_URL}${destination}`, has, permanent: true as const,
          })),
          { source: "/:path+", destination: `${SITE_URL}/:path+`, has, permanent: true as const },
          { source: "/", destination: `${SITE_URL}/`, has, permanent: true as const },
        ];
      }),
      ...legacyRoutes.map(route => ({ ...route, permanent: true as const })),
      { source: "/:path+/", destination: "/:path+", permanent: true },
    ];
  },
};

export default nextConfig;
