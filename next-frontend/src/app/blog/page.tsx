interface BlogPost {
  id: number;
  title: string;
  slug: string;
  date: string;
}

async function getPosts(): Promise<BlogPost[]> {
  const res = await fetch("http://localhost:8080/api/blog", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch blog posts");
  return res.json();
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Blog</h1>
      <ul className="mt-4 space-y-4">
        {posts.map((post) => (
          <li key={post.id}>
            <a href={`/blog/${post.slug}`} className="text-blue-500 underline">
              {post.title}
            </a>
            <p className="text-gray-500 text-sm">{post.date}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
