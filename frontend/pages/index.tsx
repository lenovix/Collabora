import Layout from "../components/Layout";

export default function Dashboard() {
  // Dummy data sementara
  const stats = [
    {
      label: "Total Files",
      value: 128,
      icon: "📄",
      color: "bg-blue-100 text-blue-700",
    },
    {
      label: "Folders",
      value: 24,
      icon: "📁",
      color: "bg-green-100 text-green-700",
    },
    {
      label: "Storage Used",
      value: "1.2 GB / 10 GB",
      icon: "💾",
      color: "bg-purple-100 text-purple-700",
    },
  ];

  const recentFiles = [
    { name: "ProjectPlan.docx", type: "file", modified: "Oct 2, 2025" },
    { name: "UI-Mockups.png", type: "file", modified: "Sep 28, 2025" },
    { name: "Meeting Notes", type: "folder", modified: "Sep 25, 2025" },
  ];

  return (
    <Layout>
      <div className="mb-6">
        <p className="text-gray-600">
          Welcome to <span className="font-semibold">Collabora</span> 🚀
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {stats.map((s, idx) => (
          <div
            key={idx}
            className="p-4 bg-white shadow rounded-lg flex items-center gap-4 border hover:shadow-md transition"
          >
            <div
              className={`w-12 h-12 flex items-center justify-center rounded-full ${s.color} text-xl`}
            >
              {s.icon}
            </div>
            <div>
              <p className="text-sm text-gray-500">{s.label}</p>
              <p className="text-lg font-semibold">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-8 flex gap-3">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition">
          ⬆️ Upload File
        </button>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 transition">
          📁 New Folder
        </button>
      </div>

      {/* Recent Files */}
      <div className="bg-white shadow rounded-lg border">
        <h3 className="px-4 py-3 border-b font-semibold">Recent Files</h3>
        <ul>
          {recentFiles.map((file, idx) => (
            <li
              key={idx}
              className="flex justify-between items-center px-4 py-2 hover:bg-gray-50 transition"
            >
              <div className="flex items-center gap-2">
                <span>{file.type === "folder" ? "📁" : "📄"}</span>
                <span className="text-gray-800">{file.name}</span>
              </div>
              <span className="text-sm text-gray-500">{file.modified}</span>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
}
