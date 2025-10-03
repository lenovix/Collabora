import Head from "next/head";
import { useState } from "react";
import { useFileStore, FileItem } from "../store/useFileStore";
import FileModal from "@/components/modal/FileModal";
import RenameModal from "@/components/modal/RenameModal";
import DeleteConfirmModal from "@/components/modal/DeleteConfirmModal";
import ContextMenu from "@/components/modal/ContextMenuModal";
import Layout from "../components/Layout";

export default function FavoritesPage() {
  const { files, removeFile, renameFile } = useFileStore();

  const starredFiles = files.filter((f) => f.isStarred);

  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);
  const [renameTarget, setRenameTarget] = useState<FileItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<FileItem | null>(null);

  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    file: FileItem | null;
  }>({ x: 0, y: 0, file: null });

  return (
    <Layout>
      <div className="relative">
        <Head>
          <title>Collabora :: Favorites</title>
        </Head>

        <p className="text-gray-600 mb-6">
          All files and folders you’ve starred will appear here for quick
          access.
        </p>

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
              {starredFiles.map((file) => (
                <tr
                  key={file.id}
                  className="hover:bg-gray-50 transition"
                  onContextMenu={(e) => {
                    e.preventDefault();
                    setContextMenu({ x: e.clientX, y: e.clientY, file });
                  }}
                >
                  <td
                    className="p-3 border-b flex items-center gap-2 cursor-pointer"
                    onClick={() =>
                      file.type === "folder"
                        ? console.log("Open folder from favorites:", file.name)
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
                    >
                      {file.name}
                    </span>
                  </td>
                  <td className="p-3 border-b capitalize">{file.type}</td>
                  <td className="p-3 border-b">{file.size || "-"}</td>
                  <td className="p-3 border-b">{file.modified}</td>
                </tr>
              ))}
              {starredFiles.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center p-6 text-gray-500">
                    No favorites yet. Try starring some files for quick
                    access.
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
          <FileModal
            file={selectedFile}
            onClose={() => setSelectedFile(null)}
          />
        )}
        {renameTarget && (
          <RenameModal
            file={renameTarget}
            siblings={files}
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
    </Layout>
  );
}
