import { create } from "zustand";

type Term = {
  termId: string;
  termLabel: string;
};

type TermsSessionState = {
  term: Term;
};

type TermsSessionActions = {
  setTerm: (currentTerm: Term) => void;
};

type TermSessionStore = TermsSessionState & TermsSessionActions;

const useTermSession = create<TermSessionStore>()((set) => ({
  term: {
    termId: "",
    termLabel: "", // Default label
  },

  setTerm: (currentTerm) => set(() => ({ term: currentTerm })),
}));

export default useTermSession;
