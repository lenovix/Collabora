import { useFileStore } from "../store/useFileStore";
import { useState } from "react";

export default function FolderCreate() {
  const { createFolder, currentFolder } = useFileStore();
  const [name, setName] = useState("");

  const handleCreate = () => {
    if (!name.trim()) return;
    createFolder(name, currentFolder);
    setName("");
  };

  return (
    <div className="flex gap-2 mb-4 items-center bg-white p-3 rounded-lg shadow-sm border text-black">
      <div className="flex items-center flex-1">
        <span className="text-gray-500 mr-2">📁</span>
        <input
          type="text"
          placeholder="Enter folder name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>
      <button
        onClick={handleCreate}
        disabled={!name.trim()}
        className={`px-4 py-2 rounded text-white transition ${
          name.trim()
            ? "bg-blue-600 hover:bg-blue-700"
            : "bg-gray-400 cursor-not-allowed"
        }`}
      >
        Create
      </button>
    </div>
  );

}
