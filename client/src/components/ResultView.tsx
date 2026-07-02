import { useState } from "react";
import { jsPDF } from "jspdf";

interface ResultViewProps {
  coverLetter: string;
  onBack: () => void;
}

export default function ResultView({ coverLetter, onBack }: ResultViewProps) {
  const [text, setText] = useState(coverLetter);
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDownloadPdf() {
    const doc = new jsPDF({ unit: "pt", format: "letter" });
    const marginX = 56;
    const marginY = 56;
    const maxWidth = doc.internal.pageSize.getWidth() - marginX * 2;
    const lineHeight = 16;
    const pageHeight = doc.internal.pageSize.getHeight();

    doc.setFont("times", "normal");
    doc.setFontSize(12);

    const lines = doc.splitTextToSize(text, maxWidth);
    let y = marginY;

    lines.forEach((line: string) => {
      if (y > pageHeight - marginY) {
        doc.addPage();
        y = marginY;
      }
      doc.text(line, marginX, y);
      y += lineHeight;
    });

    doc.save("cover-letter.pdf");
  }

  return (
    <div className="result-view">
      <label className="field">
        <span>Your cover letter (editable)</span>
        <textarea
          className="result-textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={20}
        />
      </label>

      <div className="actions">
        <button onClick={handleCopy}>{copied ? "Copied!" : "Copy"}</button>
        <button onClick={handleDownloadPdf}>Download PDF</button>
        <button className="secondary" onClick={onBack}>
          Back
        </button>
      </div>
    </div>
  );
}
