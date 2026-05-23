import { useEffect, useState } from "react";
import API from "../services/api";

function PatientTable() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    const res = await API.get("/patients");
    setPatients(res.data);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h3 className="text-xl font-semibold mb-6">
        Patient Records
      </h3>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b text-gray-500">
            <th className="py-3">ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Comorbidity</th>
          </tr>
        </thead>
        <tbody>
          {patients.map(p => (
            <tr key={p.id}
              className="border-b hover:bg-gray-50 transition">
              <td className="py-3 font-medium">{p.id}</td>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.comorbidity_score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PatientTable;
