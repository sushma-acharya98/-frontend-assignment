// Simple interface for post
interface Post {
  id: number;
  title: string;
  body: string;
}

interface PostItemProps {
  post: Post;
}

export default function PostItem({ post }: PostItemProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 mb-3 shadow-sm">
      <h3 className="font-semibold text-base text-gray-900 mb-2">{post.title}</h3>
      <p className="text-gray-700 text-sm leading-relaxed">{post.body}</p>
    </div>
  );
}
