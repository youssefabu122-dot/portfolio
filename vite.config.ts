import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type HtmlTagDescriptor, type Plugin } from "vite";
import { site } from "./src/data/site.ts";

/** Writes the SEO tags into index.html from src/data/site.ts, so the details live in one place. */
function seo(): Plugin {
  return {
    name: "portfolio-seo",
    transformIndexHtml() {
      const title = `${site.name} | ${site.role}`;
      const meta = (attrs: Record<string, string>): HtmlTagDescriptor => ({
        tag: "meta",
        attrs,
        injectTo: "head",
      });

      const tags: HtmlTagDescriptor[] = [
        { tag: "title", children: title, injectTo: "head-prepend" },
        meta({ name: "description", content: site.description }),
        meta({ name: "author", content: site.name }),
        meta({ property: "og:type", content: "website" }),
        meta({ property: "og:title", content: title }),
        meta({ property: "og:description", content: site.description }),
        meta({ name: "twitter:card", content: "summary_large_image" }),
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: site.name,
            jobTitle: "Front-End Developer",
            affiliation: { "@type": "CollegeOrUniversity", name: "Constructor University" },
            sameAs: [site.links.github, site.links.linkedin].filter(Boolean),
          }),
          injectTo: "head",
        },
      ];

      // These need an absolute address, so they appear once site.url is set.
      if (site.url) {
        const url = site.url.replace(/\/$/, "");
        tags.push(
          { tag: "link", attrs: { rel: "canonical", href: `${url}/` }, injectTo: "head" },
          meta({ property: "og:url", content: `${url}/` }),
          meta({ property: "og:image", content: `${url}/og.png` }),
          meta({ property: "og:image:width", content: "1200" }),
          meta({ property: "og:image:height", content: "630" }),
          meta({ property: "og:image:alt", content: title }),
        );
      }
      return tags;
    },
  };
}

export default defineConfig({
  // Relative paths let the same build run on a root domain or a GitHub Pages subfolder.
  base: "./",
  plugins: [react(), tailwindcss(), seo()],
});
