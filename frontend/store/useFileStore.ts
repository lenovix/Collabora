// store/useFileStore.ts
import { create } from "zustand";

export type FileItem = {
  id: number;
  name: string;
  type: "file" | "folder";
  mime?: string; // <- baru: simpan MIME bila ada
  size?: string;
  modified: string;
  parentId: number | null; // null = root
};

type FileState = {
  files: FileItem[];
  currentFolder: number | null;
  addFile: (file: FileItem) => void;
  removeFile: (id: number) => void;
  createFolder: (name: string, parentId: number | null) => void;
  setCurrentFolder: (id: number | null) => void;
  renameFile: (id: number, newName: string) => void;
  moveFile: (id: number, newParentId: number) => void;
};

export const useFileStore = create<FileState>((set) => ({
  moveFile: (id: number, newParentId: number) =>
    set((state) => ({
      files: state.files.map((f) =>
        f.id === id ? { ...f, parentId: newParentId } : f
      ),
    })),

  renameFile: (id: number, newName: string) =>
    set((state) => ({
      files: state.files.map((f) =>
        f.id === id ? { ...f, name: newName } : f
      ),
    })),

  files: [
    {
      id: 1,
      name: "Documents",
      type: "folder",
      modified: "2025-10-01",
      parentId: null,
    },
    {
      id: 2,
      name: "Images",
      type: "folder",
      modified: "2025-09-25",
      parentId: null,
    },
    {
      id: 3,
      name: "Budget.xlsx",
      type: "file",
      mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      size: "85 KB",
      modified: "2025-09-28",
      parentId: 1,
    },
    {
      id: 4,
      name: "TeamPhoto.png",
      type: "file",
      mime: "image/png",
      size: "1.2 MB",
      modified: "2025-09-20",
      parentId: 2,
    },
  ],
  currentFolder: null,
  addFile: (file) => set((state) => ({ files: [...state.files, file] })),
  removeFile: (id) =>
    set((state) => ({ files: state.files.filter((f) => f.id !== id) })),
  createFolder: (name, parentId) =>
    set((state) => ({
      files: [
        ...state.files,
        {
          id: Date.now(),
          name,
          type: "folder",
          modified: new Date().toISOString().split("T")[0],
          parentId,
        },
      ],
    })),
  setCurrentFolder: (id) => set(() => ({ currentFolder: id })),
}));
