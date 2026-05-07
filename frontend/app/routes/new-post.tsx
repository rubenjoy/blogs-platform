import { Form, redirect } from "react-router";
import { createPost } from "../api/posts.js";
import type { Route } from "./+types/new-post";

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const data = {
    title: formData.get("title"),
    body: formData.get("body"),
  };

  if (!data.title || !data.body) {
    return { error: "Title and Body are required" };
  }

  await createPost(data);
  return redirect("/posts");
}

export default function NewPost({ actionData }: Route.ComponentProps) {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Create New Post</h1>
      
      <Form method="post" className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div>
          <label htmlFor="body" className="block text-sm font-medium text-gray-700">Body</label>
          <textarea
            id="body"
            name="body"
            rows={4}
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
          ></textarea>
        </div>

        {actionData?.error && (
          <p className="text-red-600 text-sm">{actionData.error}</p>
        )}

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Create Post
        </button>
      </Form>
    </div>
  );
}
