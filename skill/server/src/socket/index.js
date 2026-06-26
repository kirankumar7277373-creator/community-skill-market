import jwt from "jsonwebtoken";
import Message from "../models/Message.js";

const onlineUsers = new Map();




export const registerSocketHandlers = (io) => {
  // allow other modules to access io/onlineUsers from non-socket code (best-effort)
  globalThis.__ioInstance = io;
  globalThis.__onlineUsersMap = onlineUsers;



  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("Authentication required"));
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.id;
      next();
    } catch {
      next(new Error("Invalid token"));
    }
  });

  io.on("connection", (socket) => {
    onlineUsers.set(socket.userId, socket.id);
    io.emit("presence:update", Array.from(onlineUsers.keys()));

    socket.on("chat:send", async ({ receiver, body }) => {
      const message = await Message.create({ sender: socket.userId, receiver, body });
      const receiverSocket = onlineUsers.get(receiver);
      if (receiverSocket) io.to(receiverSocket).emit("chat:receive", message);
      socket.emit("chat:sent", message);
    });

    socket.on("disconnect", () => {
      onlineUsers.delete(socket.userId);
      io.emit("presence:update", Array.from(onlineUsers.keys()));
    });

    // New: server-initiated notifications can be pushed to clients
    socket.on("notification:emit", ({ userId, event, payload }) => {
      if (!userId || !event) return;
      const targetSocketId = onlineUsers.get(userId);
      if (targetSocketId) io.to(targetSocketId).emit(event, payload);
    });

    // If client wants realtime notifications stream
    // Clients can listen for `notification:new` and/or `presence:update`.


  });
};
