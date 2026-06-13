import { useState } from "react";
import { extractOCR, getAnomalyScore, verifyDocument } from "../services/api";

type OCRData = {
  name: string;
  roll_number: string;
  certificate_id: string;
  marks: string;
  date: string;
  raw_text: string;
  error?: string;
};

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [ocrData, setOCRData] = useState<OCRData | null>(null);
  const [anomalyScore, setAnomalyScore] = useState<number | null>(null);
  const [certHash, setCertHash] = useState<string>("");
  const [isLikelyReal, setIsLikelyReal] = useState<boolean | null>(null);
  const [error, setError] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);

    if (selectedFile) {
      const objectUrl = URL.createObjectURL(selectedFile);
      setPreview(objectUrl);
    } else {
      setPreview("");
    }
  };

  const handleVerify = async () => {
    if (!file) {
      setError("Please upload a certificate image first.");
      return;
    }

    setLoading(true);
    setError("");
    setOCRData(null);
    setAnomalyScore(null);
    setCertHash("");
    setIsLikelyReal(null);

    try {
      const result = await verifyDocument(file);
      setOCRData(result.ocr_data);
      setAnomalyScore(result.anomaly_score);
      setCertHash(result.certificate_hash);
      setIsLikelyReal(result.is_likely_real);
    } catch (err: any) {
      setError(err?.response?.data?.error || "Verification failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleOCROnly = async () => {
    if (!file) {
      setError("Please upload a certificate image first.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await extractOCR(file);
      setOCRData(result);
    } catch (err: any) {
      setError(err?.response?.data?.error || "OCR extraction failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleScoreOnly = async () => {
    if (!file) {
      setError("Please upload a certificate image first.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await getAnomalyScore(file);
      setAnomalyScore(result.anomaly_score);
    } catch (err: any) {
      setError(err?.response?.data?.error || "Anomaly scoring failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>AI-Powered Degree Verification Prototype</h1>
        <p style={styles.subtitle}>
          Upload a certificate image to extract text, score anomalies, and generate a verification hash.
        </p>

        <div style={styles.uploadBox}>
          <input
            type="file"
            accept="image/*,.png,.jpg,.jpeg,.pdf"
            onChange={handleFileChange}
            style={styles.input}
          />
        </div>

        {preview && (
          <div style={styles.previewBox}>
            <img src={preview} alt="Certificate preview" style={styles.previewImage} />
          </div>
        )}

        <div style={styles.buttonRow}>
          <button onClick={handleOCROnly} disabled={loading} style={styles.button}>
            OCR Extract
          </button>
          <button onClick={handleScoreOnly} disabled={loading} style={styles.button}>
            Anomaly Score
          </button>
          <button onClick={handleVerify} disabled={loading} style={styles.primaryButton}>
            {loading ? "Processing..." : "Full Verify"}
          </button>
        </div>

        {error && <div style={styles.errorBox}>{error}</div>}

        {ocrData && (
          <div style={styles.resultBox}>
            <h2 style={styles.sectionTitle}>OCR Result</h2>
            <p><strong>Name:</strong> {ocrData.name || "-"}</p>
            <p><strong>Roll Number:</strong> {ocrData.roll_number || "-"}</p>
            <p><strong>Certificate ID:</strong> {ocrData.certificate_id || "-"}</p>
            <p><strong>Marks:</strong> {ocrData.marks || "-"}</p>
            <p><strong>Date:</strong> {ocrData.date || "-"}</p>
          </div>
        )}

        {anomalyScore !== null && (
          <div style={styles.resultBox}>
            <h2 style={styles.sectionTitle}>Anomaly Score</h2>
            <p><strong>Score:</strong> {anomalyScore}</p>
            <p>
              <strong>Status:</strong>{" "}
              {anomalyScore < 0.5 ? "Likely Real" : "Likely Tampered"}
            </p>
          </div>
        )}

        {certHash && (
          <div style={styles.resultBox}>
            <h2 style={styles.sectionTitle}>Verification Hash</h2>
            <p style={styles.mono}>{certHash}</p>
          </div>
        )}

        {isLikelyReal !== null && (
          <div style={styles.resultBox}>
            <h2 style={styles.sectionTitle}>Final Status</h2>
            <p>{isLikelyReal ? "Certificate appears genuine." : "Certificate may be tampered."}</p>
          </div>
        )}
      </div>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f7fb",
    padding: "24px",
    fontFamily: "Arial, sans-serif"
  },
  card: {
    width: "100%",
    maxWidth: "900px",
    background: "#fff",
    borderRadius: "16px",
    padding: "32px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
  },
  title: {
    margin: 0,
    fontSize: "32px",
    color: "#111827"
  },
  subtitle: {
    marginTop: "8px",
    color: "#4b5563",
    fontSize: "16px"
  },
  uploadBox: {
    marginTop: "24px",
    padding: "16px",
    border: "2px dashed #cbd5e1",
    borderRadius: "12px",
    background: "#f8fafc"
  },
  input: {
    width: "100%"
  },
  previewBox: {
    marginTop: "20px",
    textAlign: "center"
  },
  previewImage: {
    maxWidth: "100%",
    maxHeight: "360px",
    borderRadius: "12px",
    border: "1px solid #e5e7eb"
  },
  buttonRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginTop: "24px"
  },
  button: {
    padding: "12px 18px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    background: "#fff",
    cursor: "pointer"
  },
  primaryButton: {
    padding: "12px 18px",
    borderRadius: "10px",
    border: "none",
    background: "#2563eb",
    color: "#fff",
    cursor: "pointer"
  },
  errorBox: {
    marginTop: "20px",
    padding: "12px 16px",
    background: "#fee2e2",
    color: "#991b1b",
    borderRadius: "10px"
  },
  resultBox: {
    marginTop: "20px",
    padding: "18px",
    background: "#f8fafc",
    borderRadius: "12px",
    border: "1px solid #e5e7eb"
  },
  sectionTitle: {
    marginTop: 0,
    marginBottom: "12px",
    color: "#111827"
  },
  mono: {
    fontFamily: "monospace",
    wordBreak: "break-all"
  }
}; 
