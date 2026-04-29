const { HTTP_STATUS_CODE } = require("../../../configs/constants");
const AdminModel = require("../../../models/admin.model");
const { setAuthCookies, clearAuthCookies } = require("../../../utils/cookies");
const { generateTokens, verifyToken } = require("../../../utils/jwt");
const { comparedPassword } = require("../../../utils/password");
const { responseHelper } = require("../../../utils/response");
const { authLoginValidator } = require("../../../validation/auth.validator");

exports.authLoginActionByAdmin = async (req, res) => {
  try {
    const { error, value } = authLoginValidator.validate(req.body);
    if (error) {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.BAD_REQUEST,
        false,
        error.details[0].message,
      );
    }

    const isAdmin = await AdminModel.findOne({
      email: value.email,
    });
    if (!isAdmin) {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.UNAUTHORIZED,
        false,
        "Invalid email",
      );
    }

    const isPasswordValid = await comparedPassword(
      value.password,
      isAdmin.password,
    );
    if (!isPasswordValid) {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.UNAUTHORIZED,
        false,
        "Invalid password",
      );
    }

    const { accessToken, refreshToken } = generateTokens({
      userId: isAdmin._id,
      email: isAdmin.email,
      role: "admin",
    });

    setAuthCookies(res, { accessToken, refreshToken });

    return responseHelper(
      res,
      HTTP_STATUS_CODE.SUCCESS,
      true,
      "Login successful",
      { email: isAdmin.email, role: "admin" },
    );
  } catch (error) {
    console.log("🚀 ~ error admin login:", error);
    return responseHelper(
      res,
      HTTP_STATUS_CODE.INTERNAL_SERVER_ERROR,
      false,
      error.message ||
        error?.response?.data?.message ||
        "Internal server error",
    );
  }
};

exports.logoutActionByAdmin = (req, res) => {
  try {
    clearAuthCookies(res);
    return responseHelper(
      res,
      HTTP_STATUS_CODE.SUCCESS,
      true,
      "Logout successful",
      {},
    );
  } catch (error) {
    console.log("🚀 ~ error admin logout:", error);
    return responseHelper(
      res,
      HTTP_STATUS_CODE.INTERNAL_SERVER_ERROR,
      false,
      error.message ||
        error?.response?.data?.message ||
        "Internal server error",
    );
  }
};

exports.refreshTokenActionByAdmin = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.BAD_REQUEST,
        false,
        "Refresh token is required",
      );
    }

    const decoded = await verifyToken(refreshToken);

    if (!decoded) {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.UNAUTHORIZED,
        false,
        "Refresh token is invalid",
      );
    }

    const isAdmin = await AdminModel.findOne({
      _id: decoded.userId,
    });
    if (!isAdmin) {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.UNAUTHORIZED,
        false,
        "Admin not found",
      );
    }

    const { accessToken, refreshToken: adminRefreshToken } = generateTokens({
      userId: isAdmin._id,
      email: isAdmin.email,
      role: "admin",
    });

    setAuthCookies(res, { accessToken, refreshToken: adminRefreshToken });

    return responseHelper(
      res,
      HTTP_STATUS_CODE.SUCCESS,
      true,
      "Refresh token successful",
      {},
    );
  } catch (error) {
    console.log("🚀 ~ error admin refreshToken:", error);
    return responseHelper(
      res,
      HTTP_STATUS_CODE.INTERNAL_SERVER_ERROR,
      false,
      error.message ||
        error?.response?.data?.message ||
        "Internal server error",
    );
  }
};
