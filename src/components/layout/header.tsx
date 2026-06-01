"use client";

import { useSession } from "next-auth/react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Bell } from "lucide-react";

export function Header() {
  const { data: session } = useSession();

  return (
    <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-6">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Welcome back, {session?.user?.name?.split(" ")[0] || "User"}
        </h2>
        <p className="text-sm text-gray-500">
          Ready for your next interview session?
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full" />
        </button>

        <div className="flex items-center gap-3">
          <Avatar name={session?.user?.name || "User"} size="sm" />
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-gray-900">
              {session?.user?.name}
            </p>
            <Badge variant="default" className="mt-0.5">
              {session?.user?.role || "Candidate"}
            </Badge>
          </div>
        </div>
      </div>
    </header>
  );
}
