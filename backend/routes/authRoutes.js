const express = require("express");
const router = express.Router();
const {register, login} = require("../controllers/authController.js");
// const {getAIResponse} = require("../services/authService.js");


router.post('/register', register);
router.post('/login', login);
// router.post('/resume-match/:jobId', getAIResponse);
module.exports = router;