exports.TOKEN_EXPIRY = {
  // ACCESS_TOKEN_EXPIRY: "1m",
  ACCESS_TOKEN_EXPIRY: "15m",
  REFRESH_TOKEN_EXPIRY: "7d",
};

exports.BCRYPT_SALT_ROUNDS = 10;

exports.HTTP_STATUS_CODE = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

exports.ENUMS = {
  LOGIN_TYPE: ["manually", "google", "facebook"],
  USER_STATUS: ["active", "inactive", "deleted"],
};
