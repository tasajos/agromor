import "dotenv/config";
import express from "express";
import cors from "cors";
import { pool } from "./db.js";

import productoresRouter from "./routes/productores.js";


const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/productores", productoresRouter);


app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    app: "Agromor",
    port: Number(process.env.PORT || 3310),
    time: new Date().toISOString(),
  });
});

app.get("/api/db-test", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1 AS ok, DATABASE() AS db");
    res.json({ ok: true, result: rows[0] });
  } catch (error) {
    console.error("❌ Error DB:", error);
    res.status(500).json({
      ok: false,
      message: "No se pudo conectar a MySQLs",
      error: String(error.message || error),
    });
  }
});

const PORT = Number(process.env.PORT || 3310);
app.listen(PORT, () => console.log(`✅ Backend Agromor corriendo en http://localhost:${PORT}`));
