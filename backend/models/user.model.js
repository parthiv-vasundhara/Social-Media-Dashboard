const mongoose = require("mongoose");
const { ENUMS } = require("../configs/constants");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    userName: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    profileImage: {
      type: String,
      trim: true,
      default: null,
    },
    contact: {
      type: String,
      trim: true,
      default: null,
    },
    bio: {
      type: String,
      trim: true,
      default: null,
    },
    gender: {
      type: String,
      trim: true,
      default: null,
    },
    isTermsAccepted: {
      type: Boolean,
      default: false,
    },
    followingCount: {
      type: Number,
      default: 0,
    },
    followerCount: {
      type: Number,
      default: 0,
    },
    postCount: {
      type: Number,
      default: 0,
    },
    loginType: {
      type: String,
      enums: ENUMS.LOGIN_TYPE,
      default: ENUMS.LOGIN_TYPE[0],
    },
    status: {
      type: String,
      enums: ENUMS.USER_STATUS,
      default: ENUMS.USER_STATUS[0],
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

userSchema.index({ username: 1 });
userSchema.index({ email: 1 });
userSchema.index({ fullName: "text" });

const UserModel = mongoose.model("User", userSchema);
module.exports = UserModel;
