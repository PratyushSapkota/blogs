import SocialLinks from "../components/SocialLinks";
import { getBlogsMetadata } from "../lib/blogs";

export default function Home() {
  const blogsMetadata = getBlogsMetadata();

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-8">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <h1>Pratyush's Logs</h1>
        <SocialLinks />
      </div>

      <div className="divide-y divide-gray-200">
        {blogsMetadata.map((blogMetadata) => (
          <article key={blogMetadata.slug} className="py-6 first:pt-0">
            <h2>{blogMetadata.title}</h2>
            <time className="mt-1 block">{blogMetadata.date}</time>
            <p className="my-3">{blogMetadata.description}</p>
            <a
              href={`./${blogMetadata.slug}`}
              className="text-xs uppercase tracking-wider"
            >
              Read More
            </a>
          </article>
        ))}
      </div>
    </main>
  );
}
