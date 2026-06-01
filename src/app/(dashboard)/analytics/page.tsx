"use client";

import { useEffect, useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { StatsCards } from "@/components/dashboard/stats-cards";
import {
  ScoreChart,
  LanguageChart,
  DifficultyChart,
} from "@/components/dashboard/charts";
import { Loader2 } from "lucide-react";
import type { AnalyticsData } from "@/types";

export default function AnalyticsPage() {
  const { status } = useSession();
  const router = useRouter();
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = useCallback(async () => {
    try {
      const res = await fetch("/api/analytics");
      if (res.ok) {
        const data = await res.json();
        setAnalytics(data);
      }
    } catch (error) {
      console.error("Failed to fetch analytics:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
    if (status === "authenticated") {
      fetchAnalytics();
    }
  }, [status, router, fetchAnalytics]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-sur-copper" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-sur-ink">Insights</h1>
        <p className="text-sur-muted mt-1">
          Patterns in your interview journey
        </p>
      </div>

      {analytics && (
        <>
          <StatsCards stats={analytics} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ScoreChart data={analytics.scoreHistory || []} />
            <LanguageChart data={analytics.languageDistribution || []} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DifficultyChart data={analytics.difficultyDistribution || []} />
          </div>
        </>
      )}
    </div>
  );
}
