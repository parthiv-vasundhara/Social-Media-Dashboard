const { HTTP_STATUS_CODE } = require("../../../configs/constants");
const UserModel = require("../../../models/user.model");
const { setAuthCookies, clearAuthCookies } = require("../../../utils/cookies");
const { generateTokens, verifyToken } = require("../../../utils/jwt");
const { comparedPassword } = require("../../../utils/password");
const { responseHelper } = require("../../../utils/response");
const {
  authLoginValidator,
  authRegisterValidator,
} = require("../../../validation/auth.validator");

exports.authRegisterActionByUser = async (req, res) => {
  try {
    const { error, value } = authRegisterValidator.validate(req.body);
    if (error) {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.BAD_REQUEST,
        false,
        error.details[0].message,
      );
    }

    console.log("🚀 ~ value:", value);

    const user = new UserModel(value);
    console.log("🚀 ~ user:", user);
    await user.save();

    const { accessToken, refreshToken } = generateTokens({
      userId: user._id,
      email: user.email,
      role: "user",
    });

    setAuthCookies(res, { accessToken, refreshToken });

    return responseHelper(
      res,
      HTTP_STATUS_CODE.SUCCESS,
      true,
      "Register successful",
      { email: user.email, role: "user" },
    );
  } catch (error) {
    console.log("🚀 ~ error user register:", error);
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

exports.authLoginActionByUser = async (req, res) => {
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

    const user = await UserModel.findOne({
      email: value.email,
    });
    if (!user) {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.UNAUTHORIZED,
        false,
        "Invalid email",
      );
    }

    const isPasswordValid = await comparedPassword(
      value.password,
      user.password,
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
      userId: user._id,
      email: user.email,
      role: "user",
    });

    setAuthCookies(res, { accessToken, refreshToken });

    return responseHelper(
      res,
      HTTP_STATUS_CODE.SUCCESS,
      true,
      "Login successful",
      { email: user.email, role: "user" },
    );
  } catch (error) {
    console.log("🚀 ~ error user login:", error);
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

exports.logoutActionByUser = (req, res) => {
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
    console.log("🚀 ~ error user logout:", error);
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

exports.refreshTokenActionByUser = async (req, res) => {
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

    const user = await UserModel.findOne({
      _id: decoded.userId,
    });
    if (!user) {
      return responseHelper(
        res,
        HTTP_STATUS_CODE.UNAUTHORIZED,
        false,
        "User not found",
      );
    }

    const { accessToken, refreshToken: userRefreshToken } = generateTokens({
      userId: user._id,
      email: user.email,
      role: "user",
    });

    setAuthCookies(res, { accessToken, refreshToken: userRefreshToken });

    return responseHelper(
      res,
      HTTP_STATUS_CODE.SUCCESS,
      true,
      "Refresh token successful",
      {},
    );
  } catch (error) {
    console.log("🚀 ~ error user refreshToken:", error);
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
