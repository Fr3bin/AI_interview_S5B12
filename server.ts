import { createServer } from "http";
import { Server } from "socket.io";
import next from "next";

const dev = process.env.NODE_ENV !== "production";
const hostname = "localhost";
const port = parseInt(process.env.PORT || "3000", 10);

const app = next({ dev, hostname, port });
const handler = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer(handler);

  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  // Track connected users and their interview rooms
  const rooms = new Map<string, Set<string>>();

  io.on("connection", (socket) => {
    console.log(`Client connected: ${socket.id}`);

    socket.on("join", ({ userId, interviewId }) => {
      if (interviewId) {
        socket.join(interviewId);

        if (!rooms.has(interviewId)) {
          rooms.set(interviewId, new Set());
        }
        rooms.get(interviewId)!.add(userId);

        io.to(interviewId).emit("user-joined", {
          userId,
          users: Array.from(rooms.get(interviewId)!),
        });
      }

      socket.data.userId = userId;
      socket.data.interviewId = interviewId;
    });

    socket.on("code-change", ({ interviewId, code, language }) => {
      socket.to(interviewId).emit("code-update", { code, language });
    });

    socket.on("message-sent", ({ interviewId, message }) => {
      socket.to(interviewId).emit("new-message", message);
    });

    socket.on("typing", ({ interviewId, userId }) => {
      socket.to(interviewId).emit("user-typing", { userId });
    });

    socket.on("disconnect", () => {
      const { userId, interviewId } = socket.data;

      if (interviewId && rooms.has(interviewId)) {
        rooms.get(interviewId)!.delete(userId);
        if (rooms.get(interviewId)!.size === 0) {
          rooms.delete(interviewId);
        } else {
          io.to(interviewId).emit("user-left", {
            userId,
            users: Array.from(rooms.get(interviewId)!),
          });
        }
      }

      console.log(`Client disconnected: ${socket.id}`);
    });
  });

  httpServer
    .once("error", (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`);
      console.log(`> WebSocket server running`);
    });
});
