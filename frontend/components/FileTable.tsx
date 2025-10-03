import Head from "next/head";
import { useState } from "react";
import { useFileStore, FileItem } from "../store/useFileStore";
import FileModal from "@/components/modal/FileModal";
import RenameModal from "@/components/modal/RenameModal";
import DeleteConfirmModal from "@/components/modal/DeleteConfirmModal";
import ContextMenu from "@/components/modal/ContextMenuModal";

export default function FileTable() {
  const {
    files,
    currentFolder,
    removeFile,
    renameFile,
    setCurrentFolder,
    moveFile,
  } = useFileStore();

  const [selectedFiles, setSelectedFiles] = useState<number[]>([]);
  const [renameTarget, setRenameTarget] = useState<FileItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<FileItem | null>(null);
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    file: FileItem | null;
  }>({ x: 0, y: 0, file: null });
  const [dragOverId, setDragOverId] = useState<number | null>(null);
  const [lastSelectedIndex, setLastSelectedIndex] = useState<number | null>(
    null
  );

  const currentFiles = files.filter((f) => f.parentId === currentFolder);

  // ---- Drag & Drop Handlers ----
  const handleDragStart = (e: React.DragEvent, file: FileItem) => {
    e.dataTransfer.setData("fileId", file.id.toString());
  };

  const handleDragOver = (e: React.DragEvent, file: FileItem) => {
    if (file.type === "folder") {
      e.preventDefault();
      setDragOverId(file.id);
    }
  };

  const handleDragLeave = (file: FileItem) => {
    if (file.type === "folder") {
      setDragOverId(null);
    }
  };

  const handleDrop = (e: React.DragEvent, targetFolder: FileItem) => {
    const fileId = parseInt(e.dataTransfer.getData("fileId"), 10);
    if (targetFolder.type === "folder" && fileId !== targetFolder.id) {
      moveFile(fileId, targetFolder.id);
    }
    setDragOverId(null);
  };

  // ---- Selection Handlers ----
  const handleClick = (e: React.MouseEvent, file: FileItem, index: number) => {
    if (e.ctrlKey || e.metaKey) {
      // Toggle selection
      setSelectedFiles((prev) =>
        prev.includes(file.id)
          ? prev.filter((id) => id !== file.id)
          : [...prev, file.id]
      );
    } else if (e.shiftKey && lastSelectedIndex !== null) {
      // Range selection
      const start = Math.min(lastSelectedIndex, index);
      const end = Math.max(lastSelectedIndex, index);
      const range = currentFiles.slice(start, end + 1).map((f) => f.id);
      setSelectedFiles((prev) => Array.from(new Set([...prev, ...range])));
    } else {
      // Single selection
      setSelectedFiles([file.id]);
      setLastSelectedIndex(index);
    }
  };

  const handleDoubleClick = (file: FileItem) => {
    if (file.type === "folder") {
      setCurrentFolder(file.id);
    } else {
      // open file modal
      setSelectedFiles([file.id]);
    }
  };

  const selectedFileObj =
    selectedFiles.length === 1
      ? files.find((f) => f.id === selectedFiles[0]) || null
      : null;

  return (
    <div className="relative">
      <Head>
        <title>File Manager</title>
      </Head>

      <div className="overflow-x-auto bg-white shadow rounded-lg border">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-sm font-medium text-gray-700">
              <th className="p-3 border-b">Name</th>
              <th className="p-3 border-b">Type</th>
              <th className="p-3 border-b">Size</th>
              <th className="p-3 border-b">Modified</th>
            </tr>
          </thead>
          <tbody>
            {currentFiles.map((file, idx) => (
              <tr
                key={file.id}
                className={`hover:bg-gray-50 transition cursor-pointer ${
                  dragOverId === file.id ? "bg-blue-50" : ""
                } ${selectedFiles.includes(file.id) ? "bg-blue-100" : ""}`}
                draggable
                onDragStart={(e) => handleDragStart(e, file)}
                onDragOver={(e) => handleDragOver(e, file)}
                onDragLeave={() => handleDragLeave(file)}
                onDrop={(e) => handleDrop(e, file)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  setContextMenu({ x: e.clientX, y: e.clientY, file });
                }}
                onClick={(e) => handleClick(e, file, idx)}
                onDoubleClick={() => handleDoubleClick(file)}
              >
                <td className="p-3 border-b flex items-center gap-2">
                  {file.type === "folder" ? "📁" : "📄"}
                  <span
                    className={
                      file.type === "folder"
                        ? "text-blue-600 font-medium"
                        : "text-gray-800"
                    }
                  >
                    {file.name}
                  </span>
                </td>
                <td className="p-3 capitalize text-gray-800">{file.type}</td>
                <td className="p-3 text-gray-800">{file.size || "-"}</td>
                <td className="p-3 text-gray-800">{file.modified}</td>
              </tr>
            ))}
            {currentFiles.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center p-4 text-gray-500">
                  Empty folder
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Context Menu */}
      {contextMenu.file && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          file={contextMenu.file}
          onClose={() => setContextMenu({ ...contextMenu, file: null })}
          onView={() => selectedFileObj && console.log("View", selectedFileObj)}
          onDownload={() => console.log("Download", contextMenu.file)}
          onRename={() => setRenameTarget(contextMenu.file!)}
          onDelete={() => setDeleteTarget(contextMenu.file!)}
        />
      )}

      {/* Modals */}
      {selectedFileObj && selectedFileObj.type !== "folder" && (
        <FileModal
          file={selectedFileObj}
          onClose={() => setSelectedFiles([])}
        />
      )}
      {renameTarget && (
        <RenameModal
          file={renameTarget}
          siblings={currentFiles}
          onClose={() => setRenameTarget(null)}
          onSave={renameFile}
        />
      )}
      {deleteTarget && (
        <DeleteConfirmModal
          file={deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={(id) => removeFile(id)}
        />
      )}
    </div>
  );
}
