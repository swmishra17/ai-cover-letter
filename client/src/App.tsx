import { useState } from "react";
import UploadForm from "./components/UploadForm";
import ResultView from "./components/ResultView";
import { generateCoverLetter } from "./api";
import "./App.css";

export default function App() {
  const [coverLetter, setCoverLetter] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate(jobDescription: string, resume: File) {
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateCoverLetter(jobDescription, resume);
      setCoverLetter(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleBack() {
    setCoverLetter(null);
    setError(null);
  }

  return (
    <div className="app">
      <h1>AI Cover Letter Generator</h1>
      <p className="subtitle">
        Paste a job description, upload your resume, and get a tailored cover letter.
      </p>
      {coverLetter ? (
        <ResultView coverLetter={coverLetter} onBack={handleBack} />
      ) : (
        <UploadForm onSubmit={handleGenerate} isLoading={isLoading} error={error} />
      )}
    </div>
  );
}
