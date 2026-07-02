import { Router } from "express";
import multer from "multer";
import { extractResumeText } from "../services/resumeParser";
import { generateCoverLetter } from "../services/openai";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post("/generate", upload.single("resume"), async (req, res) => {
  try {
    const jobDescription = (req.body.jobDescription || "").trim();
    const file = req.file;

    if (!jobDescription) {
      return res.status(400).json({ error: "Job description is required." });
    }
    if (!file) {
      return res.status(400).json({ error: "Resume file is required." });
    }

    const resumeText = await extractResumeText(
      file.buffer,
      file.mimetype,
      file.originalname
    );

    if (!resumeText.trim()) {
      return res
        .status(400)
        .json({ error: "Could not extract any text from the resume." });
    }

    const coverLetter = await generateCoverLetter(resumeText, jobDescription);
    res.json({ coverLetter });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    const status = message.includes("Unsupported file type") ? 400 : 500;
    res.status(status).json({ error: message });
  }
});

export default router;
