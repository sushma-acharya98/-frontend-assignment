import { Suspense } from "react";
import UsersClient from "./usersClient";
import { getUsers } from "@/lib/api";

export default async function Page() {
  let users;

  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch users");
    }

    users = await res.json();
  } catch (error: any) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <p className="text-red-600 bg-red-50 p-4 rounded-lg">
          Error: {error.message}
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Users Dashboard</h1>

      <Suspense fallback={<p className="text-gray-600">Loading users...</p>}>
        <UsersClient users={users} />
      </Suspense>
    </div>
  );
}
