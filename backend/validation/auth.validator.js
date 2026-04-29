const joi = require("joi");

exports.authRegisterValidator = joi.object({
  fullName: joi.string().required(),
  userName: joi
    .string()
    .pattern(/^[a-zA-Z0-9._]+$/)
    .required(),
  email: joi.string().email().lowercase().required(),
  password: joi.string().required(),
  isTermsAccepted: joi.boolean().required(),
});

exports.authLoginValidator = joi.object({
  email: joi.string().email().lowercase().required(),
  password: joi.string().required(),
});
