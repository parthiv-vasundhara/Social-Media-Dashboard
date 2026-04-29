const { HTTP_STATUS_CODE } = require("../configs/constants");
const AdminModel = require("../models/admin.model");
const { verifyToken } = require("../utils/jwt");
const { responseHelper } = require("../utils/response");

exports.authentication = async (req, res, next) => {
  try {
    let token = req.cookies.accessToken;

    if (!token) {
      const authHeader = req.headers.authorization;
      if (authHeader && authHeader.startsWith("Bearer ")) {
        token = authHeader.split(" ")[1];
        console.log("✅ Token extracted from Authorization header");
      }
    }

    if (!token) {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.UNAUTHORIZED,
        false,
        "Authentication failed: No token provided",
      );
    }

    const decoded = await verifyToken(token);
    req.user = decoded;

    let userRecord = null;
    if (decoded.role === "admin") {
      userRecord = await AdminModel.findOne({
        _id: decoded.userId,
      });
    }
    //  else if (decoded.role === "user") {
    //   userRecord = await UserModel.findOne({
    //     _id: decoded.userId,
    //   });
    //  }

    if (!userRecord) {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.UNAUTHORIZED,
        false,
        "Authentication failed: User not found, please login again",
      );
    }
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.UNAUTHORIZED,
        false,
        "Authentication failed: Session has expired, please login again",
      );
    } else if (error.name === "JsonWebTokenError") {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.UNAUTHORIZED,
        false,
        "Authentication failed: Invalid token",
      );
    } else if (error.name === "NotBeforeError") {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.UNAUTHORIZED,
        false,
        "Authentication failed: Token not active yet",
      );
    } else {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.INTERNAL_SERVER_ERROR,
        false,
        error.message || "Internal server error during authentication",
      );
    }
  }
};

exports.authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.UNAUTHORIZED,
        false,
        "Authorization failed: User not authenticated",
      );
    }

    if (!allowedRoles.includes(req.user.role)) {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.FORBIDDEN,
        false,
        "Authorization failed: You do not have permission to access this resource",
      );
    }

    next();
  };
};
