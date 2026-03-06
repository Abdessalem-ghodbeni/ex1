import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProjects } from "../api";

const useDashboardStore = create(
  persist(
    (set) => ({
      projects: [],

      fetchProjects: async () => {
        try {
          const data = await getProjects();
          set({ projects: data });
        } catch (error) {
          alert("Erreur lors du chargement des projets");
        }
      },
    }),
    {
      name: "dashboard-storage", // Nom dans localStorage
    },
  ),
);

export default useDashboardStore;
