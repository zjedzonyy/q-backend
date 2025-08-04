import express from "express";

const app = express();

app.use("/health-check", (req, res) => {
  res.json("Yes, I'm alive");
});

app.listen("3000", () => {
  console.log("Started listening on port 3000");
});
