import PostsClient from "./postsClient";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  let posts;

  try {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${id}`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch posts");
    }

    posts = await res.json();
  } catch (error: any) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <p className="text-red-600 bg-red-50 p-4 rounded-lg">
          Error: {error.message}
        </p>
      </div>
    );
  }

  return <PostsClient initialPosts={posts} userId={Number(id)} />;
}
