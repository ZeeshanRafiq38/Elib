import express from "express";
import globalErrorHandler from "./middlewares/globalErrorHandler";
import userRouter from "./user/userRouter";
import { createBook } from "./book/bookController";
import bookRouter from "./book/bookRouter";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Elib Apis" });
});

app.use("/api/users", userRouter);
app.use("/api/books", bookRouter);


app.use(globalErrorHandler);

export default app;
