// validators/userValidators.js
const { body, validationResult } = require("express-validator");


function validateName(fieldName) {
  return body(fieldName)
    .notEmpty().withMessage(`${fieldName} is required`)
    .isLength({ min: 3, max: 50 }).withMessage(`${fieldName} must be 1-50 characters`);
}

function validateToken(fieldName) {
  return body(fieldName)
    .notEmpty
    ()
    .withMessage(`${fieldName} is required`)

}

function validateEmail(fieldName) {
  return body(fieldName)
    .notEmpty().withMessage(`${fieldName} is required`)
    .isEmail().withMessage(`Invalid ${fieldName}`)
    .isLength({ max: 50 }).withMessage(`${fieldName} must be <= 50 chars`);
}



function validatePassword(fieldName) {
  return body(fieldName)
    .notEmpty().withMessage(`${fieldName} is required`)
    .matches(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[._@!#$%-])[A-Za-z0-9._@!#$%-]{8,20}$/)
    .withMessage(`${fieldName} is not strong`)
    .isLength({ min: 8 }).withMessage(`${fieldName} must be at least 8 characters`);
}


// 4) DOB validator (dynamic)
function validateDateOfBirth(fieldName) {
  return body(fieldName)
    .notEmpty().withMessage(`${fieldName} is required`)
    .custom((value) => {
      const dob = new Date(value);
      if (isNaN(dob)) throw new Error(`Invalid ${fieldName} format`);

      const now = new Date();
      let age = now.getFullYear() - dob.getFullYear();
      const m = now.getMonth() - dob.getMonth();
      if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) age--;
      if (age < 13) throw new Error(`Must be at least 13 years old`);

      return true;
    });
}

// COMMON middleware
function validationMiddleware(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // build single object: { field: message }
    const formatted = {};
    errors.array().forEach(err => {
      if (!formatted[err.path]) formatted[err.path] = err.msg;
    });
    return res.status(400).json({ errors: formatted });
  }
  next();
}

module.exports = {
  validateName,
  validateEmail,
  validatePassword,
  validateDateOfBirth,
  validationMiddleware,
  validateToken
};
