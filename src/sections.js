export const SECTIONS = [
  { name: "Home", slug: "home" },
  { name: "About", slug: "about" },
  { name: "Skills", slug: "skills" },
  { name: "Projects", slug: "projects" },
  { name: "Graphics", slug: "graphics" },
  { name: "Contact", slug: "contact" },
];

export const hrefFor = (name) => {
  const s = SECTIONS.find((x) => x.name === name);
  return `#${s ? s.slug : "home"}`;
};

export const pageFromHash = (hash) => {
  const slug = (hash || "").replace(/^#\/?/, "").toLowerCase();
  return SECTIONS.find((s) => s.slug === slug)?.name || "Home";
};
