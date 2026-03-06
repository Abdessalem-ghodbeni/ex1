import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProjects } from "../api";
// On crée et exporte le store. Le résultat est une hook
// (tu l’utiliseras ensuite comme const value = useDashboardStore(state => state.projets)).
export const useDashboardStore = create(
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
