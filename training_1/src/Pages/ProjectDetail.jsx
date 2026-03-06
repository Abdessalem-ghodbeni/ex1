import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProject, deleteProject } from "../api";

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [timeLeft, setTimeLeft] = useState("");
  const loadProject = async () => {
    try {
      const data = await getProject(id);
      setProject(data);
    } catch (err) {
      alert("Erreur lors du chargement du projet");
    }
  };
  // Charger le projet
  useEffect(() => {
    loadProject();
  }, [id]);

  useEffect(() => {
    if (!project) return;
    const deadline = new Date(project.deadline);
    const interval = setInterval(() => {
      const now = new Date();
      const diff = deadline - now;
      if (diff <= 0) {
        const daysLate = Math.floor(Math.abs(diff) / (1000 * 60 * 60 * 24));
        setTimeLeft(`Deadline dépassée depuis ${daysLate} jours`);
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        setTimeLeft(`${days}j ${hours}h ${minutes}m restantes`);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [project]);

  // Suppression avec confirmation
  const handleDelete = async () => {
    if (window.confirm("Voulez-vous vraiment supprimer ce projet ?")) {
      try {
        await deleteProject(id);
        navigate("/projects");
      } catch (err) {
        alert("Erreur lors de la suppression. Veuillez réessayer.");
      }
    }
  };

  if (!project) return <div>Projet non trouvé</div>;

  return (
    <div className="container text-center mt-5">
      <h2>Détail du projet</h2>
      <p>
        <strong>Nom :</strong> {project.nom}
      </p>
      <p>
        <strong>Statut :</strong> {project.statut}
      </p>
      <p>
        <strong>Priorité :</strong> {project.priorité}
      </p>
      <p>
        <strong>Deadline :</strong> {project.deadline}
      </p>
      <p>
        <strong>Temps restant :</strong> {timeLeft}
      </p>
      <button onClick={handleDelete}>Supprimer</button>
    </div>
  );
};

export default ProjectDetail;
