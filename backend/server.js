require("dotenv").config();
const express = require("express");
const { connectToDb } = require("./configs/db");
const { env } = require("./configs/env");
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const allRoutes = require("./routes/index");
const { attachRequestLogger } = require("./utils/logger");

attachRequestLogger(app);

app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(cookieParser());
app.use("/api", allRoutes);

app.get("/health", (req, res) => {
  res.status(200).send({
    uptime: process.uptime(),
    message: "Ok",
    date: new Date(),
  });
});

connectToDb().then(() => {
  app.listen(env.PORT, () => {
    console.log(`✅ Server is running on port ${env.PORT}`);
  });
});
