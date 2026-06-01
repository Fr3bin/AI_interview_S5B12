"use client";

import { useEffect, useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import {
  Plus,
  Loader2,
  Play,
  Clock,
  Code2,
  MessageSquare,
} from "lucide-react";
import type { InterviewSession } from "@/types";

interface InterviewWithCount extends InterviewSession {
  _count?: { messages: number; codeSubmissions: number };
}

export default function InterviewsPage() {
  const { status } = useSession();
  const router = useRouter();
  const [interviews, setInterviews] = useState<InterviewWithCount[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [selectedDifficulty, setSelectedDifficulty] = useState("MEDIUM");
  const [selectedLanguage, setSelectedLanguage] = useState("javascript");

  const fetchInterviews = useCallback(async () => {
    try {
      const res = await fetch("/api/interviews");
      if (res.ok) {
        const data = await res.json();
        setInterviews(data);
      }
    } catch (error) {
      console.error("Failed to fetch interviews:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
    if (status === "authenticated") {
      fetchInterviews();
    }
  }, [status, router, fetchInterviews]);

  const startNewInterview = async () => {
    setCreating(true);
    try {
      const res = await fetch("/api/interviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `${selectedLanguage.charAt(0).toUpperCase() + selectedLanguage.slice(1)} Interview - ${selectedDifficulty}`,
          difficulty: selectedDifficulty,
          language: selectedLanguage,
        }),
      });

      if (res.ok) {
        const interview = await res.json();
        router.push(`/interview/${interview.id}`);
      }
    } catch (error) {
      console.error("Failed to create interview:", error);
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-sur-copper" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-sur-ink">Sessions</h1>
          <p className="text-sur-muted mt-1">
            Launch a new studio session or revisit past work
          </p>
        </div>
      </div>

      {/* New Interview Card */}
      <Card className="border-2 border-dashed border-sur-copper/40 bg-sur-copper/5">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Start New Interview
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Difficulty
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="EASY">Easy</option>
                <option value="MEDIUM">Medium</option>
                <option value="HARD">Hard</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Language
              </label>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
                <option value="go">Go</option>
                <option value="rust">Rust</option>
              </select>
            </div>
            <div className="flex items-end">
              <Button
                onClick={startNewInterview}
                disabled={creating}
                className="w-full"
              >
                {creating ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 mr-2" />
                    Start Interview
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Interview History */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-gray-900">
          Interview History
        </h3>
        {interviews.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">
                No interviews yet. Start your first one above!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-3">
            {interviews.map((interview) => (
              <Card
                key={interview.id}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => router.push(`/interview/${interview.id}`)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Play className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">
                          {interview.title}
                        </h4>
                        <div className="flex items-center gap-3 mt-1">
                          <Badge
                            variant={
                              interview.difficulty === "EASY"
                                ? "success"
                                : interview.difficulty === "MEDIUM"
                                ? "warning"
                                : "danger"
                            }
                          >
                            {interview.difficulty}
                          </Badge>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Code2 className="h-3 w-3" />
                            {interview.language}
                          </span>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {interview.duration}min
                          </span>
                          {interview._count && (
                            <span className="text-xs text-gray-500 flex items-center gap-1">
                              <MessageSquare className="h-3 w-3" />
                              {interview._count.messages} messages
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {interview.score !== null && interview.score !== undefined && (
                        <span className="text-lg font-bold text-green-600">
                          {interview.score}%
                        </span>
                      )}
                      <Badge
                        variant={
                          interview.status === "COMPLETED"
                            ? "success"
                            : interview.status === "IN_PROGRESS"
                            ? "warning"
                            : "default"
                        }
                      >
                        {interview.status.replace("_", " ")}
                      </Badge>
                      <span className="text-xs text-gray-400">
                        {formatDate(interview.createdAt)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
