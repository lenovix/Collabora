import { FileItem } from "@/store/useFileStore";
import { useRef, useEffect } from "react";

function ContextMenu({
  x,
  y,
  file,
  onClose,
  onView,
  onDownload,
  onRename,
  onDelete,
}: {
  x: number;
  y: number;
  file: FileItem;
  onClose: () => void;
  onView: () => void;
  onDownload: () => void;
  onRename: () => void;
  onDelete: () => void;
}) {
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <ul
      ref={menuRef}
      className="fixed bg-white border rounded shadow-lg py-1 z-50 w-40 animate-fadeIn"
      style={{ top: y, left: x }}
    >
      {file.type === "file" && (
        <>
          <li
            className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-black"
            onClick={() => {
              onView();
              onClose();
            }}
          >
            🔍 View
          </li>
          <li
            className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-black"
            onClick={() => {
              onDownload();
              onClose();
            }}
          >
            ⬇️ Download
          </li>
        </>
      )}
      <li
        className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-black"
        onClick={() => {
          onRename();
          onClose();
        }}
      >
        ✏️ Rename
      </li>
      <li
        className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-black"
        onClick={() => {
          onDelete();
          onClose();
        }}
      >
        🗑️ Delete
      </li>
    </ul>
  );
}
export default ContextMenu;