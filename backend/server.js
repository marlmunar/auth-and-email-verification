import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import router from "./routers/user.router.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 5000;

connectDB();

app.use("/api/user", router);

app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});
