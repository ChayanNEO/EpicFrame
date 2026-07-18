import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import venueRoutes from "./routes/venueRoutes.js";
import resourceRoutes from "./routes/resourceRoutes.js";
import agendaRoutes from "./routes/agendaRoutes.js";
import registrationRoutes from "./routes/registrationRoutes.js";
import sponsorRoutes from "./routes/sponsorRoutes.js";
import announcementRoutes from "./routes/announcementRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));

// Routes
app.use("/api/users", userRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/venues", venueRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/api/agenda", agendaRoutes);
app.use("/api/registrations", registrationRoutes);
app.use("/api/sponsors", sponsorRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/messages", messageRoutes);

// Start server **only after DB connection**
const PORT = process.env.PORT || 8000;

const startServer = async () => {
  try {
    await connectDB(); // wait for DB connection
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
