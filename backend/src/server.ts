import express from "express";

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "automation-backend" });
});

app.listen(4000, () => {
  console.log("Automation backend running at http://localhost:4000");
});
