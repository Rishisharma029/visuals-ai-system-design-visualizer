import { create } from 'zustand';

type ActivePanel = 'component' | 'ai' | 'analysis' | 'cost' | 'simulation' | 'failure' | 'none';

interface UIState {
  theme: 'dark' | 'light';
  activePanel: ActivePanel;
  isSidebarOpen: boolean;

  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
  setActivePanel: (panel: ActivePanel) => void;
  setSidebarOpen: (isOpen: boolean) => void;
  toggleSidebar: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  theme: 'dark',
  activePanel: 'none',
  isSidebarOpen: true,

  setTheme: (theme) => set({ theme }),
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
  setActivePanel: (panel) => set((state) => ({ activePanel: state.activePanel === panel ? 'none' : panel })),
  setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
}));
