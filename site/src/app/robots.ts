import type { MetadataRoute } from "next";

// Protótipo: bloqueia todos os buscadores. Substituir no lançamento (Fase 7).
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
