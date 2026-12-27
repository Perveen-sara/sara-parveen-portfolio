const express = require("express");
const { body } = require("express-validator");
const { createContact } = require("../controllers/contactController");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.post(
  "/",
  [
    body("name").trim().notEmpty().withMessage("Please enter your name.")
      .isLength({ max: 80 }).withMessage("Name must be 80 characters or fewer."),
    body("email").trim().isEmail().withMessage("Please enter a valid email address.")
      .normalizeEmail(),
    body("subject").optional({ values: "falsy" }).trim()
      .isLength({ max: 120 }).withMessage("Subject must be 120 characters or fewer."),
    body("message").trim().notEmpty().withMessage("Please enter a message.")
      .isLength({ min: 10, max: 3000 }).withMessage("Message must be between 10 and 3000 characters.")
  ],
  validateRequest,
  createContact
);

module.exports = router;
