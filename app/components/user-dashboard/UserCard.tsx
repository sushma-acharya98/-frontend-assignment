import Link from "next/link";

interface User {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4 shadow-sm hover:shadow-md transition-shadow">
      <h2 className="text-lg font-semibold text-gray-900">{user.name}</h2>
      <p className="text-sm text-gray-600 mt-1">{user.email}</p>
      <p className="text-sm text-gray-500 mt-1">{user.company.name}</p>

      <Link href={`/user-dashboard/${user.id}`}>
        <button className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
          View Posts
        </button>
      </Link>
    </div>
  );
}
