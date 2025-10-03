import { FileItem } from "@/store/useFileStore";
import { useState } from "react";

type RenameModalProps = {
  file: FileItem | null;
  onClose: () => void;
  onSave: (id: number, newName: string) => void;
  siblings: FileItem[];
};

function RenameModal({ file, onClose, onSave, siblings }: RenameModalProps) {
  if (!file) return null;

  const lastDot = file.name.lastIndexOf(".");
  const baseName =
    file.type === "file" && lastDot > 0
      ? file.name.substring(0, lastDot)
      : file.name;
  const extension =
    file.type === "file" && lastDot > 0 ? file.name.substring(lastDot) : "";

  const [newBaseName, setNewBaseName] = useState(baseName);
  const [error, setError] = useState("");

  const handleSave = () => {
    const finalName = newBaseName.trim() + extension;

    if (!newBaseName.trim()) {
      setError("Name cannot be empty.");
      return;
    }

    const duplicate = siblings.find(
      (f) =>
        f.id !== file.id && f.name.toLowerCase() === finalName.toLowerCase()
    );
    if (duplicate) {
      setError("Another file or folder with this name already exists.");
      return;
    }

    onSave(file.id, finalName);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          handleSave();
        }
        if (e.key === "Escape") {
          e.preventDefault();
          onClose();
        }
      }}
      tabIndex={0} // penting biar div bisa menangkap keydown
    >
      <div className="bg-white p-6 rounded-2xl shadow-2xl w-[420px] animate-fadeIn">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-blue-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          <h3 className="text-lg font-semibold text-gray-800">Rename File</h3>
        </div>

        {/* Input */}
        <input
          type="text"
          className="w-full border rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          value={newBaseName}
          onChange={(e) => {
            setNewBaseName(e.target.value);
            setError("");
          }}
          autoFocus
        />
        {extension && (
          <p className="text-gray-500 text-xs mt-2">
            File extension will remain:{" "}
            <span className="font-mono">
              {"<FileNme>"}
              {extension}
            </span>
          </p>
        )}

        {/* Error */}
        {error && (
          <div className="flex items-center gap-2 mt-3 text-red-600 text-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L4.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
            onClick={handleSave}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
export default RenameModal;