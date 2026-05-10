import "./loadEnvironment.mjs";
import express from "express";
import cors from "cors";
import "express-async-errors";

import heroes from "./routes/heroes.mjs";
import favourites from "./routes/favourites.mjs";
import comments from "./routes/comments.mjs";

const PORT = process.env.PORT || 5050;
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hero Archive API is running");
});

app.use("/heroes", heroes);
app.use("/favourites", favourites);
app.use("/comments", comments);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "An unexpected error occurred" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});