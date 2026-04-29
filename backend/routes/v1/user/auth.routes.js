const express = require("express");
const {
  authRegisterActionByUser,
  authLoginActionByUser,
  // authGoogleLoginActionByUser,
  authTrueCallerLoginActionByUser,
  // authAppleLoginActionByUser,
} = require("../../../controller/v1/user/auth.controller");
const router = express.Router();

router.post("/register", authRegisterActionByUser);
router.post("/login", authLoginActionByUser);
// router.post("/google-login", authGoogleLoginActionByUser);
// router.post("/apple-login", authAppleLoginActionByUser);
router.post("/truecaller-login", authTrueCallerLoginActionByUser);

module.exports = router;
