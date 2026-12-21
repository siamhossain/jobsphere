const { analyzeResumeMatch } = require("../services/ai/resumeMatchService");

exports.analyzeResumeMatch = (req, res) => {
    res.status(200).json({ msg: "AI controller response " });
}