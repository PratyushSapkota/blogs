import { useEffect, useRef } from "react";
import mediumZoom from "medium-zoom";

export default function BlogArticle({ title, date, content }) {
  const blogRef = useRef(null);

  useEffect(() => {
    if (!blogRef.current) return;

    const images = blogRef.current.querySelectorAll("img");
    const zoom = mediumZoom(images, {
      margin: 24,
      background: "rgba(0, 0, 0, 0.75)",
    });

    return () => zoom.detach();
  }, [content]);

  return (
    <article>
      <header className="mb-6">
        <h1>{title}</h1>
        {date && <time className="mt-1 block">{date}</time>}
      </header>

      <div
        ref={blogRef}
        className="blog"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </article>
  );
}