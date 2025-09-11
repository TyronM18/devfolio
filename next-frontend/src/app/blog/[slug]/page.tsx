interface Params {
  params: { slug: string };
}

async function getPost(slug: string) {
  const res = await fetch(`http://localhost:8080/api/blog/${slug}`, {
    cache: "no-store",
  });
  return res.json();
}

export default async function BlogPostPage({ params }: Params) {
  const post = await getPost(params.slug);

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="mt-2 text-gray-600">{post.date}</p>
      <div className="mt-6">{post.content}</div>
    </main>
  );
}
