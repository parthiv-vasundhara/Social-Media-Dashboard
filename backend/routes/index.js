const express = require("express");
const router = express.Router();
const adminRoutes = require("./v1/admin/index");
// const userRoutes = require("./v1/user/index");

router.use("/v1/admin", adminRoutes);
// router.use("/v1/user", userRoutes);

module.exports = router;
