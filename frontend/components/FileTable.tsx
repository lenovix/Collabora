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
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);
  const [renameTarget, setRenameTarget] = useState<FileItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<FileItem | null>(null);

  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    file: FileItem | null;
  }>({ x: 0, y: 0, file: null });

  const [dragOverId, setDragOverId] = useState<number | null>(null);

  const currentFolderName = currentFolder
    ? files.find((f) => f.id === currentFolder)?.name
    : "Root";

  const currentFiles = files.filter((f) => f.parentId === currentFolder);

  // ---- Drag & Drop Handlers ----
  const handleDragStart = (e: React.DragEvent, file: FileItem) => {
    e.dataTransfer.setData("fileId", file.id.toString());
  };

  const handleDragOver = (e: React.DragEvent, file: FileItem) => {
    if (file.type === "folder") {
      e.preventDefault(); // allow drop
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

  return (
    <div className="relative">
      <Head>
        <title>Collabora :: File Manager</title>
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
            {currentFiles.map((file) => (
              <tr
                key={file.id}
                className={`hover:bg-gray-50 transition ${
                  dragOverId === file.id ? "bg-blue-50" : ""
                }`}
                draggable
                onDragStart={(e) => handleDragStart(e, file)}
                onDragOver={(e) => handleDragOver(e, file)}
                onDragLeave={() => handleDragLeave(file)}
                onDrop={(e) => handleDrop(e, file)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  setContextMenu({ x: e.clientX, y: e.clientY, file });
                }}
              >
                <td
                  className="p-3 border-b flex items-center gap-2 cursor-pointer"
                  onClick={() =>
                    file.type === "folder"
                      ? setCurrentFolder(file.id)
                      : setSelectedFile(file)
                  }
                >
                  {file.type === "folder" ? "📁" : "📄"}
                  <span
                    className={
                      file.type === "folder"
                        ? "text-blue-600 font-medium"
                        : "text-gray-800"
                    }
                    onClick={() =>
                      file.type === "folder"
                        ? setCurrentFolder(file.id)
                        : setSelectedFile(file)
                    }
                  >
                    {file.name}
                  </span>
                </td>
                <td
                  className="p-3 capitalize text-gray-800"
                  onClick={() =>
                    file.type === "folder"
                      ? setCurrentFolder(file.id)
                      : setSelectedFile(file)
                  }
                >
                  {file.type}
                </td>
                <td
                  className="p-3  text-gray-800"
                  onClick={() =>
                    file.type === "folder"
                      ? setCurrentFolder(file.id)
                      : setSelectedFile(file)
                  }
                >
                  {file.size || "-"}
                </td>
                <td
                  className="p-3  text-gray-800"
                  onClick={() =>
                    file.type === "folder"
                      ? setCurrentFolder(file.id)
                      : setSelectedFile(file)
                  }
                >
                  {file.modified}
                </td>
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
          onView={() => setSelectedFile(contextMenu.file!)}
          onDownload={() => console.log("Download", contextMenu.file)}
          onRename={() => setRenameTarget(contextMenu.file!)}
          onDelete={() => setDeleteTarget(contextMenu.file!)}
        />
      )}

      {/* Modals */}
      {selectedFile && (
        <FileModal file={selectedFile} onClose={() => setSelectedFile(null)} />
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
