// store/useFileStore.ts
import { create } from "zustand";

export type FileItem = {
  id: number;
  name: string;
  type: "file" | "folder";
  mime?: string; // simpan MIME bila ada
  size?: string;
  modified: string;
  parentId: number | null; // null = root
  isStarred?: boolean; // ⭐ status favorit
};

type FileState = {
  files: FileItem[];
  trashedFiles: FileItem[]; // <- baru untuk trash
  currentFolder: number | null;
  addFile: (file: FileItem) => void;
  removeFile: (id: number) => void;
  moveToTrash: (id: number) => void; // <- pindahkan file ke trash
  restoreFile: (id: number) => void; // <- restore dari trash
  deletePermanently: (id: number) => void; // <- hapus permanen
  createFolder: (name: string, parentId: number | null) => void;
  setCurrentFolder: (id: number | null) => void;
  renameFile: (id: number, newName: string) => void;
  moveFile: (id: number, newParentId: number) => void;
  toggleStarred: (id: number) => void;
};

export const useFileStore = create<FileState>((set) => ({
  files: [
    {
      id: 1,
      name: "Documents",
      type: "folder",
      modified: "2025-10-01",
      parentId: null,
      isStarred: false,
    },
    {
      id: 2,
      name: "Images",
      type: "folder",
      modified: "2025-09-25",
      parentId: null,
      isStarred: false,
    },
    {
      id: 3,
      name: "Budget.xlsx",
      type: "file",
      mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      size: "85 KB",
      modified: "2025-09-28",
      parentId: 1,
      isStarred: true,
    },
    {
      id: 4,
      name: "TeamPhoto.png",
      type: "file",
      mime: "image/png",
      size: "1.2 MB",
      modified: "2025-09-20",
      parentId: 2,
      isStarred: false,
    },
  ],

  trashedFiles: [
  {
    id: 101,
    name: "OldDocument.docx",
    type: "file",
    mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    size: "45 KB",
    modified: "2025-09-10",
    parentId: null,
    isStarred: false,
  },
  {
    id: 102,
    name: "OldPhotos",
    type: "folder",
    modified: "2025-08-20",
    parentId: null,
    isStarred: false,
  },
  {
    id: 103,
    name: "Presentation.pptx",
    type: "file",
    mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    size: "2.3 MB",
    modified: "2025-07-30",
    parentId: null,
    isStarred: false,
  },
],


  currentFolder: null,

  addFile: (file) =>
    set((state) => ({
      files: [...state.files, { ...file, isStarred: false }],
    })),

  removeFile: (id) =>
    set((state) => ({
      files: state.files.filter((f) => f.id !== id),
    })),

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
          isStarred: false,
        },
      ],
    })),

  setCurrentFolder: (id) => set(() => ({ currentFolder: id })),

  renameFile: (id, newName) =>
    set((state) => ({
      files: state.files.map((f) =>
        f.id === id ? { ...f, name: newName } : f
      ),
    })),

  moveFile: (id, newParentId) =>
    set((state) => ({
      files: state.files.map((f) =>
        f.id === id ? { ...f, parentId: newParentId } : f
      ),
    })),

  toggleStarred: (id) =>
    set((state) => ({
      files: state.files.map((f) =>
        f.id === id ? { ...f, isStarred: !f.isStarred } : f
      ),
    })),

  moveToTrash: (id) =>
    set((state) => {
      const fileToTrash = state.files.find((f) => f.id === id);
      if (!fileToTrash) return {};
      return {
        files: state.files.filter((f) => f.id !== id),
        trashedFiles: [...state.trashedFiles, fileToTrash],
      };
    }),

  restoreFile: (id) =>
    set((state) => {
      const fileToRestore = state.trashedFiles.find((f) => f.id === id);
      if (!fileToRestore) return {};
      return {
        files: [...state.files, fileToRestore],
        trashedFiles: state.trashedFiles.filter((f) => f.id !== id),
      };
    }),

  deletePermanently: (id) =>
    set((state) => ({
      trashedFiles: state.trashedFiles.filter((f) => f.id !== id),
    })),
}));
