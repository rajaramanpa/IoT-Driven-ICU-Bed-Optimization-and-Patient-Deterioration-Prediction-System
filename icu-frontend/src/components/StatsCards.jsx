function StatsCards({ totalPatients }) {
  return (
    <div className="grid grid-cols-3 gap-6 mb-10">
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <p className="text-gray-500">Total Patients</p>
        <h2 className="text-3xl font-bold">{totalPatients}</h2>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md">
        <p className="text-gray-500">High Risk</p>
        <h2 className="text-3xl font-bold text-danger">--</h2>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-md">
        <p className="text-gray-500">System Status</p>
        <h2 className="text-2xl font-semibold text-success">
          Active
        </h2>
      </div>
    </div>
  );
}

export default StatsCards;
