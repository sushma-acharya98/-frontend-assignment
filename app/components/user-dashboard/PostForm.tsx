"use client";

import { useState } from "react";
import { postSchema } from "@/lib/validation";

interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

interface PostFormProps {
  userId: number;
  onAdd: (post: Post) => void;
}

export default function PostForm({ userId, onAdd }: PostFormProps) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState<{ title?: string; body?: string }>({});

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Validate with Zod
    const result = postSchema.safeParse({ title, body });

    if (!result.success) {
      // Set errors from Zod
      const newErrors: { title?: string; body?: string } = {};
      result.error.issues.forEach((issue) => {
        if (issue.path[0] === "title") newErrors.title = issue.message;
        if (issue.path[0] === "body") newErrors.body = issue.message;
      });
      setErrors(newErrors);
      return;
    }

    // Validation passed - create post
    const newPost: Post = {
      id: Date.now(),
      userId: userId,
      title: title,
      body: body,
    };

    // Save to localStorage
    const stored = localStorage.getItem("myPosts") || "[]";
    const allPosts: Post[] = JSON.parse(stored);
    allPosts.unshift(newPost);
    localStorage.setItem("myPosts", JSON.stringify(allPosts));

    // Tell parent about new post
    onAdd(newPost);

    // Clear form
    setTitle("");
    setBody("");
    setErrors({});
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-5 rounded-xl border border-gray-200 mb-5 shadow-sm">
      <h2 className="text-lg font-semibold mb-3 text-gray-900">Add New Post</h2>

      <div className="mb-3">
        <input
          className={`w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            errors.title ? "border-red-500 bg-red-50" : "border-gray-300"
          }`}
          placeholder="Post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && (
          <p className="text-red-600 text-sm mt-1">{errors.title}</p>
        )}
      </div>

      <div className="mb-3">
        <textarea
          className={`w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            errors.body ? "border-red-500 bg-red-50" : "border-gray-300"
          }`}
          placeholder="Post body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={3}
        />
        {errors.body && (
          <p className="text-red-600 text-sm mt-1">{errors.body}</p>
        )}
      </div>

      <button
        type="submit"
        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg font-medium"
      >
        Add Post
      </button>
    </form>
  );
}
