import express from "express";
import dotenv from "dotenv";
import transaksiRoutes from "./routers/transaksiRoutes.js";
import kasirRoutes from "./routers/kasirRoutes.js";
import coffeeRoutes from "./routers/coffeeRoutes.js";
import authRoutes from "./routers/authRoutes.js";
import laporanRoutes from "./routers/laporanRoutes.js";

dotenv.config();
const app = express();
app.use(express.json());

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/kasir", kasirRoutes);
app.use("/api/transaksi", transaksiRoutes);
app.use("/api/coffee", coffeeRoutes);
app.use("/api/laporan", laporanRoutes);
app.use("/uploads", express.static("uploads"));


// RUN SERVER
app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on http://localhost:${process.env.PORT || 3000}`);
});