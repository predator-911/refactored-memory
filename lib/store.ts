import { create } from "zustand";

export type CursorVariant = "default" | "link" | "project" | "text";

interface UIState {
  cursorVariant: CursorVariant;
  setCursorVariant: (variant: CursorVariant) => void;

  navVisible: boolean;
  setNavVisible: (visible: boolean) => void;

  soundEnabled: boolean;
  toggleSound: () => void;

  // Extension point for the Lakshya.OS alternate theme (Part 3 pivot).
  // Not built in MVP — this flag exists so adding it later doesn't
  // require restructuring every component's styling logic.
  theme: "origin" | "os";
  setTheme: (theme: "origin" | "os") => void;
}

export const useUIStore = create<UIState>((set) => ({
  cursorVariant: "default",
  setCursorVariant: (variant) => set({ cursorVariant: variant }),

  navVisible: true,
  setNavVisible: (visible) => set({ navVisible: visible }),

  soundEnabled: false,
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),

  theme: "origin",
  setTheme: (theme) => set({ theme }),
}));
