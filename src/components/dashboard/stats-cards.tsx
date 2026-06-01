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
      title: "Total Interviews",
      value: stats.totalInterviews,
      icon: MessageSquare,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Completed",
      value: stats.completedInterviews,
      icon: CheckCircle2,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Average Score",
      value: `${stats.averageScore}%`,
      icon: TrendingUp,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      title: "Success Rate",
      value: `${stats.successRate}%`,
      icon: Target,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      title: "Coding Time",
      value: `${Math.round(stats.totalCodingTime / 1000)}s`,
      icon: Clock,
      color: "text-cyan-600",
      bg: "bg-cyan-50",
    },
    {
      title: "Languages Used",
      value: "Multi",
      icon: Code2,
      color: "text-pink-600",
      bg: "bg-pink-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map((card) => (
        <Card key={card.title} className="hover:shadow-md transition-shadow">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{card.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {card.value}
                </p>
              </div>
              <div className={`p-3 rounded-xl ${card.bg}`}>
                <card.icon className={`h-6 w-6 ${card.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
