import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import BlogArticle from "../components/BlogArticle";
import Footer from "../components/Footer";
import TableOfContents from "../components/TableOfContents";
import { getBlogContent, getBlogMetadata } from "../lib/blogs";

export default function Blog() {
  const { slug } = useParams();

  const post = useMemo(() => {
    const metadata = getBlogMetadata(slug);
    if (!metadata) {
      return {
        title: "Oops!",
        date: null,
        content: "<p>This blog does not exist...</p>",
        headings: [],
      };
    }

    const { body, headings } = getBlogContent(slug);
    return {
      title: metadata.title,
      date: metadata.date,
      content: body,
      headings,
    };
  }, [slug]);

  return (
    <>
      <main className="mx-auto w-full max-w-3xl px-5 py-8">
        <Link
          to="/"
          className="mb-6 inline-block text-xs uppercase tracking-wider"
        >
          Go Back
        </Link>

        <div className="relative">
          <BlogArticle
            title={post.title}
            date={post.date}
            content={post.content}
          />
          <TableOfContents headings={post.headings} />
        </div>
      </main>
      <Footer />
    </>
  );
}
