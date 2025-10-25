import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
import contentRoutes from "./routes/contentRoutes.js";
import { swaggerDocs } from "./swagger.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("📅 Content Planner API is Running!");
});

app.use("/api/content", contentRoutes);

// Swagger Docs
swaggerDocs(app);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
