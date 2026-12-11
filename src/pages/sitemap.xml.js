/**
 * Sitemap generado en la compilación a partir de las páginas de src/pages.
 * Se excluyen las rutas dinámicas y las indicadas en EXCLUDED.
 */
const SITE = "https://www.clinicabarajas.com";

const EXCLUDED = new Set(["/404"]);

export function GET() {
  const pages = Object.keys(import.meta.glob("./**/*.astro"))
    .map((file) =>
      file
        .replace(/^\.\//, "/")
        .replace(/\.astro$/, "")
        .replace(/\/index$/, "/")
        .replace(/^\/index$/, "/")
    )
    .filter((path) => !path.includes("[") && !EXCLUDED.has(path))
    .sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)));

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    pages.map((path) => `  <url><loc>${SITE}${path}</loc></url>`).join("\n") +
    `\n</urlset>\n`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
