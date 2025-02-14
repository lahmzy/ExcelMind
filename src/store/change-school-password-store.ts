import { create } from "zustand";

interface ChangePasswordState {
    emailChange: boolean;
    setEmailChange: (value: boolean) => void;
}

const useChangePassword = create<ChangePasswordState>((set) => ({
    emailChange: false,
    setEmailChange: (value) => set({ emailChange: value }),
}));

export default useChangePassword