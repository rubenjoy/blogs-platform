import { Link } from "react-router";
import { getAllPosts } from "../api/posts.js";
import type { Route } from "./+types/posts";

export async function loader() {
  const posts = await getAllPosts();
  return { posts };
}

export default function Posts({ loaderData }: Route.ComponentProps) {
  const { posts } = loaderData;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">All Posts</h1>
        <Link
          to="/posts/new"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Create New Post
        </Link>
      </div>
      {posts.length === 0 ? (
        <p className="text-gray-500">No posts available at the moment.</p>
      ) : (
        <div className="grid gap-6">
          {posts.map((post: any) => (
            <article key={post.id} className="p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">{post.title}</h2>
              <p className="text-gray-600 leading-relaxed">{post.body || post.content}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
