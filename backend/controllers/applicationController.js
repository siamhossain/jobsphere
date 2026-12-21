const mongoose = require("mongoose");
const Application = require("../models/Application");
const Job = require("../models/Job");
const { isValidEmail, isValidURL } = require("../utils/validators");

exports.createApplication = async (req, res) => {
  try {
    const { job_id, name, email, resume_link, cover_note } = req.body;

    if (!job_id || !name || !email || !resume_link) {
      return res.status(400).json({ success: false, message: "Required fields missing" });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email" });
    }

    if (!isValidURL(resume_link)) {
      return res.status(400).json({ success: false, message: "Invalid resume URL" });
    }

    const jobExists = await Job.findById(job_id);

    if (!jobExists) {
      return res.status(404).json({ success: false, message: "Job does not exist" });
    }

    const application = await Application.create({
      job_id,
      name,
      email,
      resume_link,
      cover_note
    });

    res.status(201).json({ success: true, data: application });
  } catch {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// GET /api/applications?job=<jobId>  (admin only)
// Newest first. Each application's job_id is filled in with the job's title,
// company and location, or null if that job has since been deleted.
exports.getApplications = async (req, res) => {
  try {
    const filter = {};
    const { job } = req.query;

    if (job) {
      if (typeof job !== "string" || !mongoose.isValidObjectId(job)) {
        return res.status(400).json({ success: false, message: "Invalid job id" });
      }
      filter.job_id = job;
    }

    const applications = await Application.find(filter)
      .sort({ createdAt: -1 })
      .populate("job_id", "title company location")
      .lean();

    res.json({ success: true, count: applications.length, data: applications });
  } catch {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
