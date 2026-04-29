const jwt = require("jsonwebtoken");
const { env } = require("../configs/env");
const { TOKEN_EXPIRY } = require("../configs/constants");

exports.generateTokens = (payload) => {
  const accessToken = jwt.sign({ ...payload, type: "access" }, env.JWT_SECRET, {
    expiresIn: TOKEN_EXPIRY.ACCESS_TOKEN_EXPIRY,
  });

  const refreshToken = jwt.sign(
    { ...payload, type: "refresh" },
    env.JWT_SECRET,
    {
      expiresIn: TOKEN_EXPIRY.REFRESH_TOKEN_EXPIRY,
    },
  );

  return { accessToken, refreshToken };
};

exports.verifyToken = async (token) => {
  const decoded = await jwt.verify(token, env.JWT_SECRET);
  return decoded;
};
