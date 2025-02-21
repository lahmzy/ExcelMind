import { create } from "zustand";

interface Notification {
  title: string;
  type: "danger" | "success" | "warning";
  link?: string;
  linkText?: string;
}

interface Store {
  notifications: Notification[];
  setNotification: (notification: Notification) => void;
  deleteNotification: (index: number) => void;
}

const useTeacherNotification = create<Store>()((set) => ({
  notifications: [],
  setNotification: (notification) => set((state) => ({ ...state, notifications: { ...state.notifications, notification } })),
  deleteNotification: (index) => set((state) => ({ ...state, notifications: state.notifications.filter((_, i) => i !== index) })),
}));

export default useTeacherNotification;
