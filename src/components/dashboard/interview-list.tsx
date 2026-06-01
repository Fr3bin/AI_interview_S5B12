"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { Play, Clock, ArrowRight } from "lucide-react";

interface Interview {
  id: string;
  title: string;
  status: string;
  difficulty: string;
  language: string;
  duration: number;
  score?: number | null;
  createdAt: string;
  _count?: { messages: number; codeSubmissions: number };
}

interface InterviewListProps {
  interviews: Interview[];
}

const statusVariant: Record<string, "default" | "success" | "warning" | "danger"> = {
  SCHEDULED: "default",
  IN_PROGRESS: "warning",
  COMPLETED: "success",
  CANCELLED: "danger",
};

const difficultyVariant: Record<string, "default" | "success" | "warning" | "danger"> = {
  EASY: "success",
  MEDIUM: "warning",
  HARD: "danger",
};

export function InterviewList({ interviews }: InterviewListProps) {
  if (interviews.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Play className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No interviews yet
          </h3>
          <p className="text-gray-500 mb-4">
            Start your first AI-powered technical interview
          </p>
          <Link href="/interviews">
            <Button>Start Interview</Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Interviews</CardTitle>
        <Link href="/interviews">
          <Button variant="ghost" size="sm">
            View all
            <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {interviews.map((interview) => (
            <Link
              key={interview.id}
              href={`/interview/${interview.id}`}
              className="flex items-center justify-between p-4 rounded-xl border border-sur-border hover:border-sur-copper/50 hover:bg-sur-copper/5 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 bg-sur-cream rounded-xl group-hover:bg-sur-copper/15 transition-colors">
                  <Play className="h-5 w-5 text-sur-muted group-hover:text-sur-copper" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">
                    {interview.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant={difficultyVariant[interview.difficulty]}>
                      {interview.difficulty}
                    </Badge>
                    <span className="text-xs text-gray-500">
                      {interview.language}
                    </span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {interview.duration}min
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {interview.score !== null && interview.score !== undefined && (
                  <span className="text-sm font-semibold text-green-600">
                    {interview.score}%
                  </span>
                )}
                <Badge variant={statusVariant[interview.status]}>
                  {interview.status.replace("_", " ")}
                </Badge>
                <span className="text-xs text-gray-400">
                  {formatDate(interview.createdAt)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
