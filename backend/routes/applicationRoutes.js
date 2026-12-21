const express = require("express");
const router = express.Router();
const applicationController = require("../controllers/applicationController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.post("/", applicationController.createApplication);
router.get("/", protect, adminOnly, applicationController.getApplications);

module.exports = router;
