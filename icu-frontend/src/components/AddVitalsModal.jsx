import { useState } from "react";
import API from "../services/api";

function AddVitalsModal({ onClose }) {
  const [form, setForm] = useState({
    patient_id: "",
    heart_rate: "",
    spo2: "",
    resp_rate: "",
    bp_sys: "",
    bp_dia: "",
    hrv: "",
    age: "",
    comorbidity_score: ""
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: Number(e.target.value) });

  const handleSubmit = async () => {
    const res = await API.post("/add-vitals", form);
    setResult(res.data);
  };

  const getColor = (level) => {
    if (level === "HIGH") return "bg-danger";
    if (level === "MEDIUM") return "bg-warning";
    return "bg-success";
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center">
      <div className="bg-white p-6 rounded-2xl w-[500px] shadow-lg">
        <h3 className="text-xl font-semibold mb-4">Add Vitals</h3>

        <div className="grid grid-cols-2 gap-3">
          {Object.keys(form).map(key => (
            <input key={key}
              name={key}
              placeholder={key}
              type="number"
              className="p-2 border rounded"
              onChange={handleChange} />
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="mt-4 w-full py-2 bg-primary text-white rounded">
          Predict Risk
        </button>

        {result && (
          <div className="mt-4 text-center">
            <p className="text-lg">Risk Score: {result.risk_score}</p>
            <span className={`px-4 py-2 text-white rounded ${getColor(result.risk_level)}`}>
              {result.risk_level}
            </span>
          </div>
        )}

        <button onClick={onClose}
          className="mt-4 text-gray-500">Close</button>
      </div>
    </div>
  );
}

export default AddVitalsModal;
