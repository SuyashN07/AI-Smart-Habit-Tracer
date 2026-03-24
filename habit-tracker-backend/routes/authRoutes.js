const express = require('express');
const router = express.Router();
const { registerUser,loginUser } = require('../controllers/authController');
const { body } = require('express-validator');
const validate = require('../middleware/validate');

router.post('/register',
    [
        body("email").isEmail().withMessage("Valid email required"),
        body("password")
        .isLength({ min:6 })
        .withMessage("Password must be atleast 6 characters"),
    ],
    validate,
    registerUser);
router.post('/login',loginUser);

module.exports = router;