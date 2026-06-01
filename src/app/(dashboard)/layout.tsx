"use client";

import { SessionProvider } from "next-auth/react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <div className="min-h-screen bg-sur-cream">
        <Sidebar />
        <div className="pl-64 min-h-screen">
          <Header />
          <main className="p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </SessionProvider>
  );
}
