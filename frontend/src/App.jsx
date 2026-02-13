import React, { useState } from "react";
import axios from "axios";
import "./App.css";

const initialState = {
  age: "",
  sex: "",
  cp: "",
  trestbps: "",
  chol: "",
  fbs: "",
  restecg: "",
  thalach: "",
  exang: "",
  oldpeak: "",
  slope: "",
  ca: "",
  thal: "",
};

function App() {
  const [formData, setFormData] = useState(initialState);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePredict = async () => {
    setResult(null);
    setError("");
    try {
      const response = await axios.post("http://127.0.0.1:5000/predict", formData);
      if (response.data.risk !== undefined) {
        setResult(`Predicted Risk: ${response.data.risk}%`);
      } else {
        setError("Prediction failed");
      }
    } catch (err) {
      setError("Error: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="glass-container">
      <h2>Heart Risk Predictor</h2>

      {Object.entries(formData).map(([key, value]) => (
        <div className="form-group" key={key}>
          <label>{key.charAt(0).toUpperCase() + key.slice(1)}</label>
          {["sex", "cp", "fbs", "restecg", "exang", "slope", "thal"].includes(key) ? (
            <select name={key} value={value} onChange={handleChange}>
              <option value="">Select</option>
              {key === "sex" && (
                <>
                  <option value="1">Male</option>
                  <option value="0">Female</option>
                </>
              )}
              {key === "cp" && (
                <>
                  <option value="0">Typical Angina</option>
                  <option value="1">Atypical Angina</option>
                  <option value="2">Non-anginal Pain</option>
                  <option value="3">Asymptomatic</option>
                </>
              )}
              {key === "fbs" && (
                <>
                  <option value="1">True (FBS &gt; 120)</option>
                  <option value="0">False</option>
                </>
              )}
              {key === "restecg" && (
                <>
                  <option value="0">Normal</option>
                  <option value="1">ST-T Abnormality</option>
                  <option value="2">LV Hypertrophy</option>
                </>
              )}
              {key === "exang" && (
                <>
                  <option value="1">Yes</option>
                  <option value="0">No</option>
                </>
              )}
              {key === "slope" && (
                <>
                  <option value="0">Upsloping</option>
                  <option value="1">Flat</option>
                  <option value="2">Downsloping</option>
                </>
              )}
              {key === "thal" && (
                <>
                  <option value="1">Normal</option>
                  <option value="2">Fixed Defect</option>
                  <option value="3">Reversible Defect</option>
                </>
              )}
            </select>
          ) : (
            <input
              type="number"
              name={key}
              value={value}
              onChange={handleChange}
              placeholder={`Enter ${key}`}
            />
          )}
        </div>
      ))}

      <button onClick={handlePredict}>Predict Risk</button>

      {result && <p className="result">{result}</p>}
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default App;
