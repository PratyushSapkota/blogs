import DOMPurify from "dompurify";
import { Marked } from "marked";

export function getBlogsMetadata() {
  const metadataFiles = import.meta.glob("/src/blogs/*/metadata.json", {
    eager: true,
  });

  return Object.entries(metadataFiles)
    .map(([filePath, module]) => {
      // filePath is "/src/blogs/<slug>/metadata.json"
      const slug = filePath.split("/")[3];
      const { title, description, date } = module.default ?? module;

      return {
        slug,
        title,
        description,
        date,
      };
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getBlogMetadata(slug) {
  return getBlogsMetadata().find((metadata) => metadata.slug === slug) ?? null;
}

const markdownFiles = import.meta.glob("/src/blogs/*/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function headingSlugify(heading) {
  return heading
    .trim()
    .toLocaleLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

export function getBlogContent(slug) {
  const entry = Object.entries(markdownFiles).find(
    ([filePath]) => filePath.split("/")[3] === slug,
  );

  if (!entry) return null;

  const headings = [];
  const seenHeadings = new Map();

  const markedInstance = new Marked({
    renderer: createRenderer(slug, headings, seenHeadings),
  });
  const rawMarkdown = entry[1];

  const rawHtml = markedInstance.parse(rawMarkdown);

  return { body: DOMPurify.sanitize(rawHtml), headings: headings };
}

const blogImages = import.meta.glob(
  "/src/blogs/*/*.{png,jpg,jpeg,gif,webp,svg}",
  { eager: true, import: "default" },
);

function resolveImageUrl(slug, src) {
  if (
    !src ||
    src.startsWith("/") ||
    src.startsWith("//") ||
    URL.canParse(src)
  ) {
    return src;
  }

  const cleanPath = decodeURIComponent(src).replace(/^\.\//, "");
  return blogImages[`/src/blogs/${slug}/${cleanPath}`] ?? src;
}

function createRenderer(slug, headings, seenHeadings) {
  return {
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens);
      const level = Math.min(depth + 1, 6);
      // headings.push({ text: text, level: level });

      let headingId = headingSlugify(text);
      const count = seenHeadings.get(headingId) ?? 0;
      seenHeadings.set(headingId, count + 1);
      headingId = `${headingId}-${count + 1}`;
      headings.push({ text: text, level: level, id: headingId });
      return `<h${level} id="${headingId}" >${text}</h${level}>\n`;
    },
    image({ href, title, text }) {
      const resolvedSrc = resolveImageUrl(slug, href);
      const titleAttr = title ? ` title="${title}"` : "";
      return `<img src="${resolvedSrc}" alt="${text}"${titleAttr} loading="lazy" />`;
    },
  };
}
