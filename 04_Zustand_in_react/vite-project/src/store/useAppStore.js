
import { create } from 'zustand'


export const useAppStore = create((set) => ({
  count: 0,
  theme: "light",

  increment: () => set((s) => ({ count: s.count + 1})),
  decrement: () => set((s) => ({ count: s.count - 1})),
  toggleTheme: () => set((s) => ({ theme: s.theme === "light" ? "dark" : "light" })),
}))