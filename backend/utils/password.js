const bcrypt = require("bcrypt");
const { BCRYPT_SALT_ROUNDS } = require("../configs/constants");

exports.hashedPassword = (password) => {
  return bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
};

exports.comparedPassword = (password, hashedPassword) => {
  return bcrypt.compare(password, hashedPassword);
};
