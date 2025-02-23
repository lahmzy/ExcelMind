import { create } from "zustand";

type MessageData = {
  selectedIds: string[];
  selectedSaveAs: string[];
};

type MessageActions = {
  toggleSelectedId: (id: string) => void;
  clearSelectedIds: () => void;
  toggleSelectedSaveAs: (id: string) => void;
  setSaveAs: (ids: string[]) => void;
};

type MessageStore = MessageData & MessageActions;

export const useMessageStore = create<MessageStore>((set) => ({
  selectedIds: [],
  selectedSaveAs: [],

  toggleSelectedId: (id) =>
    set((state) => ({
      selectedIds: state.selectedIds.includes(id)
        ? state.selectedIds.filter((item) => item !== id)
        : [...state.selectedIds, id],
    })),

  clearSelectedIds: () => set({ selectedIds: [] }),

  toggleSelectedSaveAs: (id) =>
    set((state) => ({
      selectedSaveAs: state.selectedSaveAs.includes(id)
        ? state.selectedSaveAs.filter((item) => item !== id)
        : [...state.selectedSaveAs, id],
    })),

  setSaveAs: (ids) => set({ selectedSaveAs: ids }),
}));
