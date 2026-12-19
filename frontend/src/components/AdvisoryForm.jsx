import { useState } from "react";

export default function AdvisoryForm({
  title,
  description,
  fields,
  submitLabel,
  onSubmit
}) {
  const [values, setValues] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (name, value) => {
    setValues(previous => ({ ...previous, [name]: value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await onSubmit(values);
      setResult(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "This service is not available yet. Check that its backend endpoint is implemented and running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-title">
        <span className="eyebrow">CULTIVAI INTELLIGENCE</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      <div className="form-card">
        <form onSubmit={submit}>
          <div className="advisory-fields">
            {fields.map(field => (
              <div className="form-field" key={field.name}>
                <label>{field.label}</label>

                {field.type === "select" ? (
                  <select
                    required={field.required !== false}
                    value={values[field.name] || ""}
                    onChange={e => update(field.name, e.target.value)}
                  >
                    <option value="">Select {field.label}</option>
                    {field.options.map(option => (
                      <option value={option} key={option}>{option}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type || "text"}
                    min={field.min}
                    max={field.max}
                    step={field.step}
                    placeholder={field.placeholder || ""}
                    required={field.required !== false}
                    value={values[field.name] || ""}
                    onChange={e => update(field.name, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>

          <button className="primary-button" disabled={loading}>
            {loading ? "Processing..." : submitLabel || "Get Advice"}
          </button>
        </form>
      </div>

      {error && <div className="notice error-message">{error}</div>}

      {result && (
        <div className="result-card">
          <h2>Analysis result</h2>
          <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}