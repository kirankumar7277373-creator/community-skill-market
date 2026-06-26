import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import helmet from "helmet";
import http from "http";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";
import adminRoutes from "./routes/adminRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import skillRoutes from "./routes/skillRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import { registerSocketHandlers } from "./socket/index.js";
import notificationRoutes from "./routes/notificationRoutes.js";



// Load .env reliably from the server folder (not dependent on current working directory)
// Load env from the project root .env (located at skill/server/.env)
// Load .env from skill/server/.env regardless of cwd
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const serverEnvPath = path.join(__dirname, "../.env");
// fallback path (not used yet)
const serverEnvPathAlt = path.join(__dirname, "../.env");
dotenv.config({ path: serverEnvPath });
console.log("Loaded .env from:", serverEnvPath, "MONGODB_URI set:", !!process.env.MONGODB_URI);






const requiredEnv = ["MONGODB_URI", "JWT_SECRET"];
const missingEnv = requiredEnv.filter((k) => !process.env[k]);
if (missingEnv.length) {
  console.error(`Missing required environment variables: ${missingEnv.join(", ")}`);
  console.error(
    "Expected a server/.env with values for at least MONGODB_URI and JWT_SECRET (see .env.example if present)."
  );
  process.exit(1);
}

let dbConnected = false;
try {
  await connectDB();
  dbConnected = true;
} catch (err) {
  console.error("Failed to connect to MongoDB:", err);
  process.exit(1);
}



const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true }
});


const corsOptions = {
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true
};

app.use(cors(corsOptions));
app.use(helmet());

app.use(express.json({ limit: "1mb" }));

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 250,
    standardHeaders: true,
    legacyHeaders: false
  })
);

app.use(morgan("dev"));


app.get("/api/health", (_req, res) => res.json({ status: "ok", app: "Community Skill Marketplace" }));
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/notifications", notificationRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});

registerSocketHandlers(io);

const PORT = Number(process.env.PORT) || 5000;

// Start server once. If PORT is already in use, the process should exit.
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

server.on("error", (err) => {
  if (err?.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Stop the other process or change PORT in .env.`);
  } else {
    console.error("Server failed to start:", err);
  }
  process.exit(1);
});
