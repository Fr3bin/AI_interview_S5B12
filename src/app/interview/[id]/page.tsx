"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { SessionProvider, useSession } from "next-auth/react";
import { ChatPanel } from "@/components/chat/chat-panel";
import { CodeEditor } from "@/components/editor/code-editor";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Clock,
  Loader2,
  StopCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import type { ChatMessage } from "@/types";

function InterviewRoomContent() {
  const params = useParams();
  const router = useRouter();
  const { data: session, status } = useSession();
  const [interview, setInterview] = useState<{ id: string; status: string; language: string } | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [ending, setEnding] = useState(false);

  const fetchInterview = useCallback(async () => {
    try {
      const [messagesRes, interviewsRes] = await Promise.all([
        fetch(`/api/chat?interviewId=${params.id}`),
        fetch(`/api/interviews`),
      ]);

      if (messagesRes.ok) {
        const messagesData = await messagesRes.json();
        setMessages(messagesData);
      }

      if (interviewsRes.ok) {
        const interviewsData = await interviewsRes.json();
        const current = interviewsData.find((i: { id: string }) => i.id === params.id);
        if (current) {
          setInterview(current);
        } else {
          setInterview({ id: params.id as string, status: "IN_PROGRESS", language: "javascript" });
        }
      } else {
        setInterview({ id: params.id as string, status: "IN_PROGRESS", language: "javascript" });
      }
    } catch (error) {
      console.error("Failed to fetch interview:", error);
      setInterview({ id: params.id as string, status: "IN_PROGRESS", language: "javascript" });
    } finally {
      setLoading(false);
    }
  }, [params.id]);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
    if (status === "authenticated" && params.id) {
      fetchInterview();
    }
  }, [status, params.id, router, fetchInterview]);

  useEffect(() => {
    if (interview?.status === "IN_PROGRESS") {
      const interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [interview?.status]);

  const endInterview = async () => {
    setEnding(true);
    try {
      const res = await fetch(`/api/interviews/${params.id}/complete`, {
        method: "POST",
      });
      if (res.ok) {
        const data = await res.json();
        toast.success(`Interview completed! Score: ${data.score}%`);
        router.push("/interviews");
      } else {
        toast.error("Failed to end interview");
      }
    } catch (error) {
      console.error("Failed to end interview:", error);
      toast.error("Something went wrong");
    } finally {
      setEnding(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-sur-ink">
        <div className="text-center">
          <Loader2 className="h-10 w-10 animate-spin text-sur-copper-light mx-auto mb-4" />
          <p className="text-white/70 font-medium">Opening studio session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-sur-cream">
      <div className="h-14 bg-sur-ink border-b border-white/5 flex items-center justify-between px-4 text-white">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push("/interviews")}
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Button>
          <div className="h-6 w-px bg-white/10" />
          <h1 className="font-display font-semibold">Studio Session</h1>
          <Badge variant="success" className="!bg-sur-mint/20 !text-sur-mint border-0">
            LIVE
          </Badge>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-white/70">
            <Clock className="h-4 w-4 text-sur-copper-light" />
            <span className="font-mono text-sur-copper-light">{formatTime(elapsedTime)}</span>
          </div>
          <Button
            variant="destructive"
            size="sm"
            onClick={endInterview}
            disabled={ending}
          >
            {ending ? (
              <Loader2 className="h-4 w-4 animate-spin mr-1" />
            ) : (
              <StopCircle className="h-4 w-4 mr-1" />
            )}
            End Interview
          </Button>
        </div>
      </div>

      {/* Main content - split view */}
      <div className="flex-1 flex gap-4 p-4 min-h-0">
        {/* Chat panel */}
        <div className="w-1/2 flex flex-col min-h-0">
          <ChatPanel
            interviewId={params.id as string}
            initialMessages={messages}
            userName={session?.user?.name || "User"}
          />
        </div>

        {/* Code editor */}
        <div className="w-1/2 flex flex-col min-h-0">
          <CodeEditor
            interviewId={params.id as string}
            defaultLanguage={interview?.language || "javascript"}
            userId={session?.user?.id}
          />
        </div>
      </div>
    </div>
  );
}

export default function InterviewRoom() {
  return (
    <SessionProvider>
      <InterviewRoomContent />
    </SessionProvider>
  );
}
