require("dotenv").config();
const express = require("express");
const { connectToDb } = require("./configs/db");
const { env } = require("./configs/env");
const app = express();

connectToDb().then(() => {
  app.listen(env.PORT, () => {
    console.log(`✅ Server is running on port ${env.PORT}`);
  });
});
