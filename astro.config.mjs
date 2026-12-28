// @ts-check
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightSidebarTopics from "starlight-sidebar-topics";

// The wiki has three levels: areas (the tabs along the top), groups (folding lists in the left
// column, one area at a time) and pages. An area is a folder under src/content/docs, a group is a
// folder inside it, and a page is a Markdown file in a group. Add a group here once; its pages
// list themselves.
//
// A tab opens the first page of its first group, so there is always something to read: the page with
// the lowest sidebar.order. A new release goes first in its folder, so Releases opens on it by itself.
const DOCS = new URL("./src/content/docs/", import.meta.url);
const firstPage = (folder) => {
  const order = (file) => Number(readFileSync(new URL(`${folder}/${file}`, DOCS), "utf8").match(/^ +order: *(-?[\d.]+)/m)?.[1] ?? 99);
  const [file] = readdirSync(new URL(`${folder}/`, DOCS)).filter((f) => f.endsWith(".md")).sort((a, b) => order(a) - order(b) || a.localeCompare(b));
  return `/${folder}/${file.replace(/\.md$/, "")}/`;
};
// Small areas show all their pages at once. In a big one (folded), only the group being read is open.
const area = (id, label, groups, folded = false) => ({
  id, label, link: firstPage(`${id}/${groups[0][1]}`),
  items: groups.map(([name, folder]) => ({ label: name, collapsed: folded, items: [{ autogenerate: { directory: `${id}/${folder}` } }] })),
});

const AREAS = [
  area("start", "Get started", [["First steps", "first-steps"], ["Your kind of computer", "your-computer"]]),
  area("shuffle", "Shuffle", [
    ["Cards and workspaces", "cards-and-workspaces"],
    ["Search", "search"],
    ["Files", "files"],
    ["Around the screen", "around-the-screen"],
    ["Keys and touch", "keys-and-touch"],
    ["Notes", "notes"],
    ["Helpers", "helpers"],
    ["Shuffle Settings", "settings"],
    ["When something goes wrong", "when-something-goes-wrong"],
  ], true),
  area("apps", "Apps and devices", [
    ["Getting apps", "getting-apps"],
    ["Games", "games"],
    ["Everyday apps", "everyday-apps"],
    ["Devices and files", "devices-and-files"],
  ]),
  area("releases", "Releases", [["2026", "2026"]]),
  area("open", "Open source", [["The open parts", "the-open-parts"]]),
];

// Old addresses that still work. An area's own address (/releases/) goes to the page its tab opens.
const MOVED = {
  "/shuffle/cards-and-workspaces/zones/": "/shuffle/cards-and-workspaces/big-displays/",
  ...Object.fromEntries(AREAS.map((a) => [`/${a.id}/`, a.link])),
};
// Astro makes each one a small page that sends the reader on. Cloudflare reads _redirects and does it
// before any page is drawn. 302, because the newest release changes.
const cloudflareRedirects = {
  name: "cloudflare-redirects",
  hooks: {
    "astro:build:done": ({ dir }) => writeFileSync(new URL("_redirects", dir),
      Object.entries(MOVED).flatMap(([from, to]) => [`${from} ${to} 302`, `${from.slice(0, -1)} ${to} 302`]).join("\n") + "\n"),
  },
};
// The open parts, the GitHub mark and "Suggest a change to this page" all lead to GitHub. They open in a
// new tab, so the page being read stays where it is. Links inside the wiki, and to the site, don't.
const githubInNewTab = {
  name: "github-in-new-tab",
  hooks: {
    "astro:build:done": ({ dir }) => {
      for (const file of readdirSync(dir, { recursive: true }).filter((f) => f.endsWith(".html"))) {
        const page = new URL(file, dir);
        writeFileSync(page, readFileSync(page, "utf8").replace(/<a (?=[^>]*href="https:\/\/github\.com\/)[^>]*>/g,
          (a) => a.replace(/ rel="[^"]*"/, "").replace("<a ", '<a target="_blank" rel="noopener" ')));
      }
    },
  },
};

export default defineConfig({
  site: "https://wiki.shuffleplasma.com",
  redirects: MOVED,
  integrations: [
    cloudflareRedirects,
    githubInNewTab,
    starlight({
      title: "Shuffle Wiki",
      description: "How to use Shuffle, what changed in every release, and how the open parts work.",
      logo: { dark: "./src/assets/mark-dark.svg", light: "./src/assets/mark-light.svg" },
      favicon: "/favicon.svg",
      social: [{ icon: "github", label: "GitHub", href: "https://github.com/Good-Input-Co/shuffle-wiki" }],
      editLink: { baseUrl: "https://github.com/Good-Input-Co/shuffle-wiki/edit/main/" },
      lastUpdated: true,
      customCss: ["@fontsource-variable/manrope", "./src/styles/shuffle.css"],
      components: { Header: "./src/components/Header.astro", PageTitle: "./src/components/PageTitle.astro" },
      expressiveCode: { themes: ["github-dark"], styleOverrides: { borderRadius: "8px" } },
      plugins: [
        starlightSidebarTopics(AREAS, { exclude: ["/"] }),
      ],
    }),
  ],
});
