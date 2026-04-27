const jwt = require("jsonwebtoken");
const { env } = require("../configs/env");
const { TOKEN_EXPIRY } = require("../configs/constants");

exports.generateAccessToken = (payload) => {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: TOKEN_EXPIRY.ACCESS_TOKEN_EXPIRY,
  });
};

exports.generateRefreshToken = (payload) => {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: TOKEN_EXPIRY.REFRESH_TOKEN_EXPIRY,
  });
};
