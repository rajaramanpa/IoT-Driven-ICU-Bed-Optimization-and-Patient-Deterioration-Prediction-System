import { Activity } from "lucide-react";

function Sidebar() {
  return (
    <div className="w-64 bg-white shadow-md p-6 min-h-screen">
      <div className="flex items-center gap-2 mb-10">
        <Activity className="text-primary" />
        <h2 className="text-2xl font-bold text-primary">
          ICU SaaS
        </h2>
      </div>

      <p className="text-gray-500 text-sm">
        AI-driven ICU risk prediction platform
      </p>
    </div>
  );
}

export default Sidebar;
