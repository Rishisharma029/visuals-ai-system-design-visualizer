'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ArchNode, ArchEdge } from '@/app/types';
import { nanoid } from 'nanoid';

export interface Project {
  id: string;
  name: string;
  description: string;
  nodes: ArchNode[];
  edges: ArchEdge[];
  createdAt: number;
  updatedAt: number;
  thumbnail?: string;
}

interface ProjectStore {
  projects: Project[];
  activeProjectId: string | null;
  createProject: (name: string, description?: string) => Project;
  saveProject: (id: string, nodes: ArchNode[], edges: ArchEdge[]) => void;
  deleteProject: (id: string) => void;
  loadProject: (id: string) => Project | undefined;
  renameProject: (id: string, name: string) => void;
  duplicateProject: (id: string) => Project;
  setActiveProject: (id: string | null) => void;
  getRecentProjects: (limit?: number) => Project[];
}

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set, get) => ({
      projects: [],
      activeProjectId: null,

      createProject: (name: string, description = '') => {
        const newProject: Project = {
          id: nanoid(),
          name,
          description,
          nodes: [],
          edges: [],
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };

        set((state) => ({
          projects: [newProject, ...state.projects],
          activeProjectId: newProject.id,
        }));

        return newProject;
      },

      saveProject: (id: string, nodes: ArchNode[], edges: ArchEdge[]) => {
        set((state) => ({
          projects: state.projects.map((project) =>
            project.id === id
              ? {
                  ...project,
                  nodes,
                  edges,
                  updatedAt: Date.now(),
                }
              : project
          ),
        }));
      },

      deleteProject: (id: string) => {
        set((state) => ({
          projects: state.projects.filter((project) => project.id !== id),
          activeProjectId:
            state.activeProjectId === id ? null : state.activeProjectId,
        }));
      },

      loadProject: (id: string) => {
        const project = get().projects.find((p) => p.id === id);
        if (project) {
          set({ activeProjectId: id });
        }
        return project;
      },

      renameProject: (id: string, name: string) => {
        set((state) => ({
          projects: state.projects.map((project) =>
            project.id === id
              ? { ...project, name, updatedAt: Date.now() }
              : project
          ),
        }));
      },

      duplicateProject: (id: string) => {
        const projectToDuplicate = get().projects.find((p) => p.id === id);
        if (!projectToDuplicate) {
          throw new Error('Project not found');
        }

        const duplicate: Project = {
          ...projectToDuplicate,
          id: nanoid(),
          name: `${projectToDuplicate.name} (Copy)`,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };

        set((state) => ({
          projects: [duplicate, ...state.projects],
          activeProjectId: duplicate.id,
        }));

        return duplicate;
      },

      setActiveProject: (id: string | null) => {
        set({ activeProjectId: id });
      },

      getRecentProjects: (limit = 6) => {
        return [...get().projects]
          .sort((a, b) => b.updatedAt - a.updatedAt)
          .slice(0, limit);
      },
    }),
    {
      name: 'visuals-ai-projects',
    }
  )
);

export default useProjectStore;
