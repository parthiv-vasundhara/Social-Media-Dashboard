const express = require("express");
const {
  authLoginActionByAdmin,
  refreshTokenActionByAdmin,
  logoutActionByAdmin,
} = require("../../../controllers/v1/admin/auth.controller");
const {
  authentication,
  authorizeRoles,
} = require("../../../middlewares/auth.middleware");
const router = express.Router();

router.post("/login", authLoginActionByAdmin);
router.get(
  "/logout",
  authentication,
  authorizeRoles("admin"),
  logoutActionByAdmin,
);
router.get("/refresh", refreshTokenActionByAdmin);

module.exports = router;
