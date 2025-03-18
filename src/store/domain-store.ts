import { create } from "zustand";
import { persist } from "zustand/middleware";

type DomainStatus = "pending" | "rejected" | "approved" | "start";

interface DomainStore {
  domainStatus: DomainStatus;
  setDomainStatus: (status: DomainStatus) => void;
}

export const useDomainStore = create<DomainStore>()(
  persist(
    (set) => ({
      domainStatus: "start", 
      setDomainStatus: (status) => set({ domainStatus: status }),
    }),
    {
      name: "domain-status-storage", 
    }
  )
);
