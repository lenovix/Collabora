import Head from "next/head";
import { useState } from "react";
import Layout from "../components/Layout";
import { useFileStore, FileItem } from "../store/useFileStore";
import DeleteConfirmModal from "@/components/modal/DeleteConfirmModal";

export default function TrashPage() {
  const { trashedFiles, restoreFile, deletePermanently } = useFileStore();
  const [deleteTarget, setDeleteTarget] = useState<FileItem | null>(null);

  return (
    <Layout>
      <Head>
        <title>Collabora :: Trash</title>
      </Head>
      {trashedFiles.length === 0 ? (
        <p className="text-gray-500">Your trash is empty.</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow rounded-lg border">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left text-sm font-medium text-gray-700">
                <th className="p-3 border-b">Name</th>
                <th className="p-3 border-b">Type</th>
                <th className="p-3 border-b">Size</th>
                <th className="p-3 border-b">Modified</th>
                <th className="p-3 border-b text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {trashedFiles.map((file) => (
                <tr key={file.id} className="hover:bg-gray-50 transition">
                  <td className="p-3  flex items-center gap-2">
                    {file.type === "folder" ? "📁" : "📄"}
                    <span className="text-gray-800">{file.name}</span>
                  </td>
                  <td className="p-3  capitalize text-gray-800">{file.type}</td>
                  <td className="p-3  text-gray-800">{file.size || "-"}</td>
                  <td className="p-3  text-gray-800">{file.modified}</td>
                  <td className="p-3  text-center flex justify-center gap-2">
                    <button
                      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition"
                      onClick={() => restoreFile(file.id)}
                    >
                      Restore
                    </button>
                    <button
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                      onClick={() => setDeleteTarget(file)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {deleteTarget && (
        <DeleteConfirmModal
          file={deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={(id) => {
            deletePermanently(id);
            setDeleteTarget(null);
          }}
        />
      )}
    </Layout>
  );
}
