"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Send, Bot, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import toast from "react-hot-toast";
import type { ChatMessage } from "@/types";

interface ChatPanelProps {
  interviewId: string;
  initialMessages: ChatMessage[];
  userName: string;
}

export function ChatPanel({
  interviewId,
  initialMessages,
  userName,
}: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamingContent]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: input.trim(),
      role: "user",
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input.trim();
    setInput("");
    setIsLoading(true);
    setStreamingContent("");

    try {
      const res = await fetch("/api/chat/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: currentInput, interviewId }),
      });

      if (!res.ok) {
        throw new Error("Failed to get response");
      }

      if (!res.body) {
        const text = await res.text();
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            content: text,
            role: "assistant",
            createdAt: new Date(),
          },
        ]);
        setIsLoading(false);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;
        setStreamingContent(accumulated);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          content: accumulated,
          role: "assistant",
          createdAt: new Date(),
        },
      ]);
      setStreamingContent("");
    } catch (error) {
      console.error("Failed to send message:", error);
      toast.error("Failed to get AI response. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-sur-paper rounded-2xl border border-sur-border sur-card-elevated overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-sur-border bg-sur-cream/50">
        <div className="p-2 bg-sur-copper/15 rounded-xl">
          <Bot className="h-5 w-5 text-sur-copper" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-sur-ink">AI Sur Guide</h3>
          <p className="text-xs text-sur-mint-dim font-medium flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-sur-mint animate-pulse" />
            Live
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
          >
            {msg.role === "assistant" && (
              <div className="flex-shrink-0">
                <div className="h-8 w-8 bg-gradient-to-br from-sur-copper to-sur-copper-dark rounded-xl flex items-center justify-center">
                  <Bot className="h-4 w-4 text-white" />
                </div>
              </div>
            )}

            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                msg.role === "user"
                  ? "bg-sur-ink text-white"
                  : "bg-sur-cream border border-sur-border text-sur-ink"
              }`}
            >
              {msg.role === "assistant" ? (
                <div className="prose prose-sm max-w-none prose-p:my-1 prose-pre:bg-sur-slate prose-pre:text-sur-cream prose-code:text-sur-copper prose-code:bg-sur-copper/10 prose-code:px-1 prose-code:rounded">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              ) : (
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              )}
            </div>

            {msg.role === "user" && (
              <div className="flex-shrink-0">
                <Avatar name={userName} size="sm" />
              </div>
            )}
          </div>
        ))}

        {/* Streaming message */}
        {isLoading && streamingContent && (
          <div className="flex gap-3">
            <div className="h-8 w-8 bg-gradient-to-br from-sur-copper to-sur-copper-dark rounded-xl flex items-center justify-center flex-shrink-0">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div className="max-w-[80%] rounded-2xl px-4 py-2.5 bg-sur-cream border border-sur-border text-sur-ink">
              <div className="prose prose-sm max-w-none prose-p:my-1 prose-pre:bg-sur-slate prose-pre:text-sur-cream prose-code:text-sur-copper prose-code:bg-sur-copper/10 prose-code:px-1 prose-code:rounded">
                <ReactMarkdown>{streamingContent}</ReactMarkdown>
              </div>
            </div>
          </div>
        )}

        {/* Loading indicator */}
        {isLoading && !streamingContent && (
          <div className="flex gap-3">
            <div className="h-8 w-8 bg-gradient-to-br from-sur-copper to-sur-copper-dark rounded-xl flex items-center justify-center">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div className="bg-sur-cream rounded-2xl px-4 py-3 border border-sur-border">
              <div className="flex items-center gap-2 text-sm text-sur-muted">
                <Loader2 className="h-4 w-4 animate-spin" />
                Thinking...
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-sur-border bg-sur-cream/30">
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Share your approach..."
            className="flex-1 resize-none rounded-xl border border-sur-border bg-sur-paper px-4 py-3 text-sm text-sur-ink focus:outline-none focus:ring-2 focus:ring-sur-copper/40 focus:border-sur-copper max-h-32"
            rows={1}
          />
          <Button
            onClick={sendMessage}
            disabled={!input.trim() || isLoading}
            size="icon"
            className="rounded-xl h-11 w-11"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
