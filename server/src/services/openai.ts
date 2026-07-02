import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL,
});
const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

export async function generateCoverLetter(
  resumeText: string,
  jobDescription: string
): Promise<string> {
  const completion = await client.chat.completions.create({
    model,
    messages: [
      {
        role: "system",
        content:
          "You are an expert career coach who writes concise, compelling, and honest cover letters. " +
          "Write in a professional but natural tone, tailored to the specific job description, " +
          "drawing only on experience that actually appears in the candidate's resume. " +
          "Do not invent facts. Output only the cover letter body text, with no subject line or extra commentary.",
      },
      {
        role: "user",
        content: `JOB DESCRIPTION:\n${jobDescription}\n\nRESUME:\n${resumeText}\n\nWrite a tailored cover letter for this job based on this resume.`,
      },
    ],
  });

  const text = completion.choices[0]?.message?.content;
  if (!text) {
    throw new Error("OpenAI returned an empty response.");
  }
  return text.trim();
}
