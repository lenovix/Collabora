import { FileItem } from "@/store/useFileStore";

type ModalProps = {
  file: FileItem | null;
  onClose: () => void;
};

function FileModal({ file, onClose }: ModalProps) {
  if (!file || file.type === "folder") return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white p-6 rounded-2xl shadow-2xl w-[420px] animate-fadeIn">
        {/* Header */}
        <h3 className="text-xl font-semibold text-gray-800 mb-4 truncate">
          {file.name}
        </h3>

        {/* File Info */}
        <div className="text-sm text-gray-600 space-y-2 border rounded-lg p-3 bg-gray-50">
          <p>
            <span className="font-medium">📂 Type:</span> {file.type}
          </p>
          <p>
            <span className="font-medium">📏 Size:</span>{" "}
            {/* tampilkan size apa adanya; kalau undefined tampil '-' */}
            {file.size ?? "-"}
          </p>
          <p>
            <span className="font-medium">🕒 Modified:</span> {file.modified}
          </p>
        </div>

        {/* Preview (hanya untuk gambar; fallback ke placeholder) */}
        {file.name.match(/\.(png|jpg|jpeg|gif)$/i) ? (
          <div className="mt-4">
            {/* Saat ini FileItem belum menyimpan Blob/URL, jadi kita pakai placeholder.
              Jika nanti kamu simpan previewUrl atau blob, ganti src ke nilai itu. */}
            <img
              src="/logo.png"
              alt="preview"
              className="rounded-lg border w-full object-contain max-h-56"
            />
          </div>
        ) : null}

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition"
            onClick={onClose}
          >
            Close
          </button>
          <button
            className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium transition"
            // nanti sambungkan ke route download / API
          >
            Download
          </button>
        </div>
      </div>
    </div>
  );
}
export default FileModal;