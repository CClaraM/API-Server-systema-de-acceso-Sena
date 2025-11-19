import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import adminRoutes from "./src/routes/admin.routes.js";
import deviceRoutes from "./src/routes/device.routes.js";
import authRoutes from "./src/routes/auth.routes.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use("/api/admin", adminRoutes);
app.use("/api/device", deviceRoutes);
app.use("/api/auth", authRoutes);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on http://0.0.0.0:${PORT}`);
});
