exports.setAuthCookies = (res, tokens) => {
  const isProd = process.env.NODE_ENV === "production";
  // console.log("🚀 ~ process.env.NODE_ENV:", process.env.NODE_ENV)

  res.cookie("accessToken", tokens.accessToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "Strict" : "Lax",
    // maxAge:  60 * 1000,
    maxAge: 15 * 60 * 1000,
  });

  res.cookie("refreshToken", tokens.refreshToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "Strict" : "Lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

exports.clearAuthCookies = (res) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");
};
