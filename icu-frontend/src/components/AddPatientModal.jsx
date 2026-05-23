import { useState } from "react";
import API from "../services/api";

function AddPatientModal({ onClose, refresh }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    comorbidity_score: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    await API.post("/add-patient", form);
    refresh();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center">
      <div className="bg-white p-6 rounded-2xl w-96 shadow-lg">
        <h3 className="text-xl font-semibold mb-4">
          Add Patient
        </h3>

        <input name="name" placeholder="Name"
          className="w-full mb-3 p-2 border rounded"
          onChange={handleChange} />

        <input name="age" type="number" placeholder="Age"
          className="w-full mb-3 p-2 border rounded"
          onChange={handleChange} />

        <input name="comorbidity_score" type="number"
          placeholder="Comorbidity Score"
          className="w-full mb-4 p-2 border rounded"
          onChange={handleChange} />

        <div className="flex justify-end gap-2">
          <button onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded">
            Cancel
          </button>

          <button onClick={handleSubmit}
            className="px-4 py-2 bg-primary text-white rounded">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddPatientModal;
