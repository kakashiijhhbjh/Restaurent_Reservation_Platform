import express from "express";
import cors from "cors";
import reservationRoute from "./routes/ReservationRoute.js";

const app = express();

// FIXED CORS CONFIG
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.use(express.json());
app.use("/reservation", reservationRoute);
export default app;