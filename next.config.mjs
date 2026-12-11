/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      { source: "/roadmap", destination: "/course", permanent: true },
      { source: "/tools", destination: "/course", permanent: true },
      { source: "/tools/:slug*", destination: "/course", permanent: true },
      { source: "/projects", destination: "/course", permanent: true },
      { source: "/projects/:slug*", destination: "/course", permanent: true },
      { source: "/monetize", destination: "/course", permanent: true },
      { source: "/monetize/:slug*", destination: "/course", permanent: true },
      { source: "/use-cases", destination: "/workflows", permanent: true },
      { source: "/use-cases/:slug*", destination: "/workflows", permanent: true },
      { source: "/glossary/:slug", destination: "/glossary?q=:slug", permanent: true },
      { source: "/prompts/:slug", destination: "/prompts#:slug", permanent: true },
    ];
  },
};

export default nextConfig;
