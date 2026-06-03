import { create } from 'zustand'

interface AuthModalStore {
  isOpen: boolean
  mode: 'sign-in' | 'sign-up'
  open: (mode?: 'sign-in' | 'sign-up') => void
  close: () => void
  setMode: (mode: 'sign-in' | 'sign-up') => void
}

export const useAuthModal = create<AuthModalStore>((set) => ({
  isOpen: false,
  mode: 'sign-in',
  open: (mode = 'sign-in') => set({ isOpen: true, mode }),
  close: () => set({ isOpen: false }),
  setMode: (mode) => set({ mode }),
}))
