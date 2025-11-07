import { useEffect, useState } from "react";

function AdminPanel() {
  const [data, setData] = useState([]);

  
  useEffect(() => {
    fetch("http://localhost:8000/api/admin/experiences")
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  
  const handleAction = async (id, status) => {
    await fetch(`http://localhost:8000/api/admin/experience/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setData(data.map((item) => (item._id === id ? { ...item, status } : item)));
  };

  const handleLogout = () => {
    
    window.location.href = "/admin-login";
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <table className="min-w-full text-sm text-left text-gray-700">
          <thead className="bg-gray-200 text-gray-900 uppercase text-xs">
            <tr>
              <th className="px-6 py-3">Company</th>
              <th className="px-6 py-3">Position</th>
              <th className="px-6 py-3">Experience</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((exp) => (
              <tr
                key={exp._id}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4 font-medium">{exp.company}</td>
                <td className="px-6 py-4">{exp.position}</td>
                <td className="px-6 py-4 text-gray-600 truncate max-w-xs">
                  {exp.experience}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      exp.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : exp.status === "rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {exp.status}
                  </span>
                </td>
                <td className="px-6 py-4 space-x-2">
                  <button
                    onClick={() => handleAction(exp._id, "approved")}
                    className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleAction(exp._id, "rejected")}
                    className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {data.length === 0 && (
          <div className="text-center py-10 text-gray-500">No data found</div>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;
