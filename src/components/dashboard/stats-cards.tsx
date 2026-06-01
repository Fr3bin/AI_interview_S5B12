"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  MessageSquare,
  CheckCircle2,
  TrendingUp,
  Clock,
  Target,
  Code2,
} from "lucide-react";

interface StatsCardsProps {
  stats: {
    totalInterviews: number;
    completedInterviews: number;
    averageScore: number;
    totalCodingTime: number;
    successRate: number;
  };
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: "Total Sessions",
      value: stats.totalInterviews,
      icon: MessageSquare,
      accent: "bg-sur-copper/10 text-sur-copper",
    },
    {
      title: "Completed",
      value: stats.completedInterviews,
      icon: CheckCircle2,
      accent: "bg-sur-mint/10 text-sur-mint-dim",
    },
    {
      title: "Avg Score",
      value: `${stats.averageScore}%`,
      icon: TrendingUp,
      accent: "bg-sur-copper/10 text-sur-copper-dark",
    },
    {
      title: "Success Rate",
      value: `${stats.successRate}%`,
      icon: Target,
      accent: "bg-amber-100 text-amber-800",
    },
    {
      title: "Code Runtime",
      value: `${Math.round(stats.totalCodingTime / 1000)}s`,
      icon: Clock,
      accent: "bg-sur-slate-light/10 text-sur-slate",
    },
    {
      title: "Languages",
      value: "Multi",
      icon: Code2,
      accent: "bg-sur-mint/10 text-sur-mint-dim",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map((card) => (
        <Card key={card.title} className="hover:shadow-lg transition-shadow border-sur-border/80">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-sur-muted">
                  {card.title}
                </p>
                <p className="font-display text-2xl font-bold text-sur-ink mt-1">
                  {card.value}
                </p>
              </div>
              <div className={`p-3 rounded-xl ${card.accent}`}>
                <card.icon className="h-6 w-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
