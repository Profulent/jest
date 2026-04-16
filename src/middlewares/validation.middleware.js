import { body, validationResult } from "express-validator";

const registerUserValidationRules = [

  body("username")
    .isString()
    .withMessage("Username must be a string.")
    .isLength({ min: 3, max: 20 })
    .withMessage("Username must be between 3 and 20 characters.")
]