"use client";

import { useState } from "react";
import SearchBar from "@/app/components/user-dashboard/SearchBar";
import UserCard from "@/app/components/user-dashboard/UserCard";

interface User {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

interface UsersClientProps {
  users: User[];
}

export default function UsersClient({ users }: UsersClientProps) {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) => {
    const searchTerm = search.toLowerCase();
    return (
      user.name.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm)
    );
  });

  return (
    <div>
      <SearchBar value={search} onChange={setSearch} />

      {filteredUsers.length === 0 && (
        <p className="text-gray-500 text-center py-8">No users found</p>
      )}

      {filteredUsers.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
