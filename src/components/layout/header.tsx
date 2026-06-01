"use client";

import { useSession } from "next-auth/react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export function Header() {
  const { data: session } = useSession();

  return (
    <header className="h-16 border-b border-sur-border bg-sur-paper/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-40">
      <div>
        <h2 className="font-display text-lg font-semibold text-sur-ink">
          Hello, {session?.user?.name?.split(" ")[0] || "there"}
        </h2>
        <p className="text-sm text-sur-muted">
          Your studio is ready for the next session
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-sur-mint/10 border border-sur-mint/20">
          <span className="h-2 w-2 rounded-full bg-sur-mint animate-pulse" />
          <span className="text-xs font-semibold text-sur-mint-dim uppercase tracking-wide">
            Studio online
          </span>
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-sur-border">
          <Avatar name={session?.user?.name || "User"} size="sm" />
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-sur-ink">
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
