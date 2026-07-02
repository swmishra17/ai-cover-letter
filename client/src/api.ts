export async function generateCoverLetter(
  jobDescription: string,
  resume: File
): Promise<string> {
  const formData = new FormData();
  formData.append("jobDescription", jobDescription);
  formData.append("resume", resume);

  const response = await fetch("/api/generate", {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to generate cover letter.");
  }

  return data.coverLetter as string;
}
