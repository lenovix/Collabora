import { useFileStore } from "../store/useFileStore";
import { Home, ChevronRight } from "lucide-react";

export default function Breadcrumb() {
  const { files, currentFolder, setCurrentFolder } = useFileStore();

  const buildPath = (
    folderId: number | null
  ): { id: number | null; name: string }[] => {
    if (folderId === null) return [{ id: null, name: "Root" }];
    const folder = files.find((f) => f.id === folderId && f.type === "folder");
    if (!folder) return [{ id: null, name: "Root" }];
    return [
      ...buildPath(folder.parentId),
      { id: folder.id, name: folder.name },
    ];
  };

  const path = buildPath(currentFolder);

  return (
    <nav
      className="flex items-center gap-1 mb-4 text-sm text-gray-700"
      aria-label="Breadcrumb"
    >
      {path.map((p, i) => (
        <div key={p.id || "root"} className="flex items-center">
          <button
            onClick={() => setCurrentFolder(p.id)}
            className={`flex items-center gap-1 px-2 py-1 rounded-md transition ${
              i === path.length - 1
                ? "bg-blue-50 text-blue-700 font-medium cursor-default"
                : "text-blue-600 hover:bg-blue-100 hover:text-blue-700"
            }`}
            disabled={i === path.length - 1}
          >
            {i === 0 ? (
              <Home size={14} className="shrink-0" />
            ) : (
              <span className="truncate max-w-[120px]">{p.name}</span>
            )}
          </button>
          {i < path.length - 1 && (
            <ChevronRight size={14} className="mx-1 text-gray-400" />
          )}
        </div>
      ))}
    </nav>
  );
}
