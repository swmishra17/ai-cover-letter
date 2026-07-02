import { useState } from "react";
import type { FormEvent } from "react";

interface UploadFormProps {
  onSubmit: (jobDescription: string, resume: File) => void;
  isLoading: boolean;
  error: string | null;
}

const ACCEPTED_EXTENSIONS = [".pdf", ".docx"];

export default function UploadForm({ onSubmit, isLoading, error }: UploadFormProps) {
  const [jobDescription, setJobDescription] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (file) {
      const lower = file.name.toLowerCase();
      const isValid = ACCEPTED_EXTENSIONS.some((ext) => lower.endsWith(ext));
      if (!isValid) {
        setFileError("Please upload a PDF or DOCX file.");
        setResume(null);
        return;
      }
    }
    setFileError(null);
    setResume(file);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!resume || !jobDescription.trim()) return;
    onSubmit(jobDescription.trim(), resume);
  }

  const canSubmit = jobDescription.trim().length > 0 && resume && !isLoading;

  return (
    <form className="upload-form" onSubmit={handleSubmit}>
      <label className="field">
        <span>Job description</span>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here..."
          rows={10}
          required
        />
      </label>

      <label className="field">
        <span>Resume (PDF or DOCX)</span>
        <input type="file" accept=".pdf,.docx" onChange={handleFileChange} required />
        {resume && <span className="file-name">{resume.name}</span>}
      </label>

      {(fileError || error) && <p className="error-text">{fileError || error}</p>}

      <button type="submit" disabled={!canSubmit}>
        {isLoading ? "Generating..." : "Generate Cover Letter"}
      </button>
    </form>
  );
}
