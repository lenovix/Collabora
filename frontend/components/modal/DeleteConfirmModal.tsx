import { useEffect } from "react";
import { FileItem } from "@/store/useFileStore";

type DeleteModalProps = {
  file: FileItem | null;
  onClose: () => void;
  onConfirm: (id: number) => void;
};

function DeleteConfirmModal({ file, onClose, onConfirm }: DeleteModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Enter" && file) onConfirm(file.id);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [file, onClose, onConfirm]);

  if (!file) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 animate-fadeIn">
      <div className="bg-white p-6 rounded-xl shadow-2xl w-[400px] animate-scaleIn">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-red-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
          <h3 className="text-lg font-semibold text-gray-800">
            Delete {file.type === "folder" ? "Folder" : "File"}
          </h3>
        </div>

        {/* Message */}
        <p className="text-gray-600 mb-6">
          Are you sure you want to delete{" "}
          <span className="font-medium text-gray-900">"{file.name}"</span>?{" "}
          <br />
          This action cannot be undone.
        </p>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button
            className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium transition"
            onClick={() => {
              onConfirm(file.id);
              onClose();
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
export default DeleteConfirmModal;