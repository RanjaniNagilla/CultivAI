import { useState } from "react";
import { ScanSearch, UploadCloud, Image as ImageIcon } from "lucide-react";
import advisoryService from "../services/advisoryService";

export default function DiseaseDetection() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const chooseFile = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    if (!selected.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }

    if (selected.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5 MB.");
      return;
    }

    setError("");
    setResult(null);
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const analyze = async () => {
    if (!file) {
      setError("Please upload a plant image first.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await advisoryService.detectDisease(file);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Disease detection service is not available yet.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-title">
        <span className="eyebrow">PLANT HEALTH INTELLIGENCE</span>
        <h1>Plant Disease Detection</h1>
        <p>Upload a clear image of a plant leaf for AI-assisted analysis.</p>
      </div>

      <div className="form-card upload-card">
        <div className="upload-icon"><ScanSearch size={35} /></div>
        <h2>Upload your plant image</h2>
        <p>Use a well-lit image with the affected leaf clearly visible.</p>

        <label className="upload-area">
          {preview ? (
            <img src={preview} alt="Selected plant leaf" className="upload-preview" />
          ) : (
            <>
              <UploadCloud size={40} />
              <strong>Click to select an image</strong>
              <small>PNG, JPG or WEBP · Maximum 5 MB</small>
            </>
          )}
          <input type="file" accept="image/*" onChange={chooseFile} hidden />
        </label>

        {file && <p className="selected-file"><ImageIcon size={16} /> {file.name}</p>}

        <button className="primary-button" onClick={analyze} disabled={loading || !file}>
          {loading ? "Analyzing..." : "Analyze Plant Image"}
        </button>

        {error && <p className="error-message">{error}</p>}

        {result && (
          <div className="result-card">
            <h2>Analysis result</h2>
            <pre>{JSON.stringify(result, null, 2)}</pre>
            <p className="notice">
              AI image analysis can be wrong. Confirm important disease
              management decisions with an agricultural expert.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}