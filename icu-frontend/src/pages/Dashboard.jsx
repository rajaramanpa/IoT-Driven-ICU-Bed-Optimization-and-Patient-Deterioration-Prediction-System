import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import StatsCards from "../components/StatsCards";
import PatientTable from "../components/PatientTable";
import AddPatientModal from "../components/AddPatientModal";
import AddVitalsModal from "../components/AddVitalsModal";
import API from "../services/api";

function Dashboard() {
  const [showPatientModal, setShowPatientModal] = useState(false);
  const [showVitalsModal, setShowVitalsModal] = useState(false);
  const [totalPatients, setTotalPatients] = useState(0);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const res = await API.get("/patients");
    setTotalPatients(res.data.length);
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold mb-8">
          ICU Monitoring Dashboard
        </h1>

        <StatsCards totalPatients={totalPatients} />

        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setShowPatientModal(true)}
            className="px-6 py-3 bg-primary text-white rounded-xl shadow">
            Add Patient
          </button>

          <button
            onClick={() => setShowVitalsModal(true)}
            className="px-6 py-3 bg-gray-800 text-white rounded-xl shadow">
            Add Vitals
          </button>
        </div>

        <PatientTable />

        {showPatientModal &&
          <AddPatientModal
            onClose={() => setShowPatientModal(false)}
            refresh={fetchStats}
          />
        }

        {showVitalsModal &&
          <AddVitalsModal
            onClose={() => setShowVitalsModal(false)}
          />
        }
      </div>
    </div>
  );
}

export default Dashboard;
