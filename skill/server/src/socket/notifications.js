// Socket helpers for booking/notification events
// Note: this module is imported by socket/index.js

export const emitToUser = (io, onlineUsers, userId, event, payload) => {
  const socketId = onlineUsers.get(userId);
  if (socketId) io.to(socketId).emit(event, payload);
};

