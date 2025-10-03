import Layout from "../components/Layout";
import FileTable from "../components/FileTable";
import FileUpload from "../components/FileUpload";
import Breadcrumb from "../components/Breadcrumb";
import FolderCreate from "../components/FolderCreate";

export default function Explorer() {
  return (
    <Layout>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            📂 Document Explorer
          </h2>
          <p className="text-sm text-gray-500">
            Kelola file dan folder Anda dengan mudah
          </p>
        </div>
        <div className="flex gap-2">
          <FileUpload />
          <FolderCreate />
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="mb-4">
        <Breadcrumb />
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl shadow border overflow-hidden">
        <FileTable />
      </div>
    </Layout>
  );
}
