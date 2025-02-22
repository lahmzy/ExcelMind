import { create } from "zustand";

type MessageData = {
  selectedIds: string[];
};

type MessageActions = {
  toggleSelectedId: (id: string) => void;
  clearSelectedIds: () => void;
};

type MessageStore = MessageData & MessageActions;

export const useMessageStore = create<MessageStore>((set) => ({
  selectedIds: [],

  toggleSelectedId: (id) =>
    set((state) => ({
      selectedIds: state.selectedIds.includes(id)
        ? state.selectedIds.filter((item) => item !== id)
        : [...state.selectedIds, id],
    })),

  clearSelectedIds: () => set({ selectedIds: [] }),
}));
