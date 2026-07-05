import "dotenv/config"; // .env ဖိုင်ကို အရင်ဆုံး ဖတ်ရန်
import express from "express";
import cors from "cors";
import morgan from "morgan";
import logger from "./utils/logger";
import { clear } from "node:console";

const app = express();
app.use(express.static("public")); // ပုံတွေကို, localhost:ကြည့်လို့ ရအောင်လုပ်တာပါ

// 1. Middleware များ
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//---------------------------------------------------------------------

// 3. Routes
import { router as productRouter } from "./routes/product.js";
import { router as userRouter } from "./routes/user.js";
import { router as postRouter } from "./routes/post";
import { router as refreshRouter } from "./routes/refreshToken";

app.use("/api/products", productRouter);
app.use("/api/users", userRouter);
app.use("/api/posts", postRouter);
app.use("/api/refresh", refreshRouter);

app.get("/", (req, res) => {
  res.json({ msg: "Server is running at port " + PORT });
});

//--------------------------------------------------------------
// 2. Morgan Logging (Status code အလိုက် ဖိုင်ခွဲခြင်း)
// Success log အတွက်
app.use(
  morgan("combined", {
    skip: (req, res) => res.statusCode >= 400,
    stream: { write: (message) => logger.info(message.trim()) },
  }),
);

// Error log အတွက်
app.use(
  morgan("combined", {
    skip: (req, res) => res.statusCode < 400,
    stream: { write: (message) => logger.error(message.trim()) },
  }),
);

// 4. Global Error Handling Middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  logger.error(`Global Error: ${err.message}`);
  res.status(500).json({ error: "Something went wrong!" });
});

//---------------------------------------------------------------
// 5. Server စတင်ခြင်း
const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  clear();
  console.log(`Server is running at ${process.env.PORT}...`);
  logger.info(`Server is running at http://localhost:${PORT}`);
});
