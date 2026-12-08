import { useEffect, useState } from "react";

const INDENT_BY_DEPTH = {
  1: "pl-0",
  2: "pl-3",
  3: "pl-6",
};

export default function TableOfContents({ headings }) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    if (headings.length === 0) return;

    let frameId = null;

    const updateActiveHeading = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActiveId(headings[headings.length - 1].id);
        return;
      }

      let currentId = headings[0].id;
      for (const { id } of headings) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 100) {
          currentId = id;
        } else {
          break;
        }
      }

      setActiveId(currentId);
    };

    const onScroll = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        updateActiveHeading();
        frameId = null;
      });
    };

    updateActiveHeading();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <aside className="hidden lg:block lg:absolute lg:right-full lg:top-0 lg:mr-12 lg:h-full">
      <nav aria-label="Table of contents" className="sticky top-8 w-48 text-sm">
        <ul className="space-y-2 border-l border-gray-200 pl-3">
          {headings.map((heading) => (
            <li key={heading.id} className={INDENT_BY_DEPTH[heading.level]}>
              <a
                href={`#${heading.id}`}
                className={`toc-link ${activeId === heading.id ? "active" : ""}`}
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}