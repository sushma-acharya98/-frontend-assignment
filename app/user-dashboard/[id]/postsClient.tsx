"use client";

import { useState, useEffect } from "react";
import PostForm from "@/app/components/user-dashboard/PostForm";
import PostItem from "@/app/components/user-dashboard/PostItem";
import Pagination from "@/app/components/user-dashboard/Pagination";
import Link from "next/link";

interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

interface PostsClientProps {
  initialPosts: Post[];
  userId: number;
}

const POSTS_PER_PAGE = 5;

export default function PostsClient({
  initialPosts,
  userId,
}: PostsClientProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("myPosts") || "[]");
    const userStoredPosts = stored.filter((p: Post) => p.userId === userId);

    const allPosts = [...userStoredPosts, ...initialPosts];
    setPosts(allPosts);
  }, [userId, initialPosts]);

  // Add new post
  function handleAddPost(newPost: Post) {
    setPosts((prev) => [newPost, ...prev]);
    setCurrentPage(1);
  }

  function handlePageChange(page: number) {
    setCurrentPage(page);
  }

  // pagination
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const visiblePosts = posts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Posts</h1>
        <Link
          href="/user-dashboard"
          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          ← Back to Users
        </Link>
      </div>

      <PostForm userId={userId} onAdd={handleAddPost} />

      {posts.length === 0 && (
        <p className="text-gray-500 text-center py-8">No posts yet</p>
      )}

      {visiblePosts.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
