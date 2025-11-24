import express from "express";
import cors from "cors";
import { authRouter } from "./routes/auth";
import { paymentsRouter } from "./routes/payments";
import { expensesRouter } from "./routes/expenses";
import { serviceRequestsRouter } from "./routes/serviceRequests";
import { messagesRouter } from "./routes/messages";
import { receiptsRouter } from "./routes/receipts";
import { buildingsRouter } from "./routes/buildings";
import { residentsRouter } from "./routes/residents";
import { errorHandler } from "./middleware/errorHandler";

export const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "building-manager-backend" });
});

app.use("/auth", authRouter);
app.use("/buildings", buildingsRouter);
app.use("/residents", residentsRouter);
app.use("/payments", paymentsRouter);
app.use("/expenses", expensesRouter);
app.use("/service-requests", serviceRequestsRouter);
app.use("/messages", messagesRouter);
app.use("/receipts", receiptsRouter);

// error handler last
app.use(errorHandler);