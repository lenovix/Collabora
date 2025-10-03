// components/FileUpload.tsx
import { useRef } from "react";
import { useFileStore } from "../store/useFileStore";

export default function FileUpload() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const addFile = useFileStore((s) => s.addFile);
  const currentFolder = useFileStore((s) => s.currentFolder);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      const file = e.target.files[0];

      addFile({
        id: Date.now(),
        name: file.name,
        type: "file",
        mime: file.type || undefined,
        size: `${(file.size / 1024).toFixed(2)} KB`,
        modified: new Date().toISOString().split("T")[0],
        parentId: currentFolder ?? null,
      });

      e.target.value = ""; // reset input
    }
  };

  return (
    <div className="mb-4">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
      <button
        onClick={handleUploadClick}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Upload File
      </button>
    </div>
  );
}
