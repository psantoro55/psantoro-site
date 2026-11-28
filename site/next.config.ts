import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Não repassar o console do navegador ao servidor de desenvolvimento: neste disco,
  // a gravação do registro fazia o servidor recarregar a página em loop.
  logging: { browserToTerminal: false },
  partialPrefetching: true,
  // Endereços antigos que já circularam
  async redirects() {
    return [
      { source: "/nova-colecao", destination: "/em-breve", permanent: true },
      // A coleção que está para chegar tem uma página só: EmBreve…
      { source: "/colecoes/astorya", destination: "/em-breve", permanent: false },
    ];
  },
  images: {
    // Protótipo: fotos ainda servidas pelo site atual
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.psantorojoias.com.br",
        pathname: "/uploads/images/**",
      },
      // Fotos cadastradas na Nuvemshop (CDN da plataforma)
      { protocol: "https", hostname: "**.mitiendanube.com" },
      { protocol: "https", hostname: "**.nuvemshop.com.br" },
      // Capas dos vídeos do YouTube
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
