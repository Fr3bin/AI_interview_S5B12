"use client";

import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io(typeof window !== "undefined" ? window.location.origin : "http://localhost:3000", {
      transports: ["websocket", "polling"],
      autoConnect: false,
    });
  }
  return socket;
}

export function connectSocket(userId: string, interviewId?: string) {
  const s = getSocket();

  if (!s.connected) {
    s.connect();
  }

  s.emit("join", { userId, interviewId });
  return s;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

export function onCodeUpdate(callback: (data: { code: string; language: string }) => void) {
  const s = getSocket();
  s.on("code-update", callback);
  return () => { s.off("code-update", callback); };
}

export function emitCodeChange(interviewId: string, code: string, language: string) {
  const s = getSocket();
  s.emit("code-change", { interviewId, code, language });
}

export function onNewMessage(callback: (message: { id: string; content: string; role: string; createdAt: Date }) => void) {
  const s = getSocket();
  s.on("new-message", callback);
  return () => { s.off("new-message", callback); };
}

export function emitMessageSent(interviewId: string, message: { id: string; content: string; role: string }) {
  const s = getSocket();
  s.emit("message-sent", { interviewId, message });
}

export function emitTyping(interviewId: string, userId: string) {
  const s = getSocket();
  s.emit("typing", { interviewId, userId });
}

export function onUserTyping(callback: (data: { userId: string }) => void) {
  const s = getSocket();
  s.on("user-typing", callback);
  return () => { s.off("user-typing", callback); };
}
