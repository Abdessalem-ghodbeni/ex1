import { create } from "zustand";
import { getProjects } from "../api";

const useDashboardStore = create((set) => ({
  projects: [],

  fetchProjects: async () => {
    try {
      const data = await getProjects();
      set({ projects: data });
    } catch (error) {
      alert("Erreur lors du chargement des projets");
    }
  },
}));

export default useDashboardStore;
