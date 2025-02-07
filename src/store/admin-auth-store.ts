import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface IUser {
  schoolName: string;
  email: string;
  country: string;
  state: string;
  password: string;
}

type StoreData = {
  data: {
    user: IUser | null;
    step: number;
  };
};

type StoreAction = {
  addUser: (user: Partial<IUser>) => void;
  updateStep: (step: number) => void;
  resetUser: () => void;
};

type Store = StoreData & StoreAction;

const useAdminAuthStore = create<Store>()(
  persist(
    (set) => ({
      data: {
        user: {
          schoolName: "",
          email: "",
          country: "",
          state: "",
          password: "",
        },
        step: 0,
      },
      addUser: (user: Partial<IUser>) =>
        set((state) => ({
          data: {
            ...state.data,
            user: { ...state.data.user!, ...user },
          },
        })),
      resetUser: () =>
        set((state) => ({
          data: { ...state.data, user: null },
        })),
      updateStep: (step: number) =>
        set((state) => ({
          data: { ...state.data, step },
        })),
    }),
    {
      name: "admin-auth-storage",
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);

export default useAdminAuthStore;
