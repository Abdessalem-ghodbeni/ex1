import axios from "axios";
//// comme le service en angular , on cree un fichier api.js pour centraliser les appels a l api et eviter de dupliquer le code dans les composants
const API_URL = "http://localhost:3001/projects";

export const getProjects = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Erreur lors de la recuperation des projets : ", error);
    throw error; // On relance l erreur pour la gerer fil   composant si necessaire
  }
};

export const getProject = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Erreur lors de la récupération du projet ${id}:`, error);
    throw error;
  }
};

export const addProject = async (project) => {
  try {
    const response = await axios.post(API_URL, project);
    return response.data;
  } catch (error) {
    console.error("Erreur lors de l ajout du projet:", error);
    throw error;
  }
};

export const deleteProject = async (id) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
  } catch (error) {
    console.error(`Erreur lors de la suppression du projet ${id}:`, error);
    throw error;
  }
};
