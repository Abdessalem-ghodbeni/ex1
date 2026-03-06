import { useEffect } from "react";
import useDashboardStore from "../store/dashboardStore";

const Dashboard = () => {
  const { projects, fetchProjects } = useDashboardStore();

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  // Comptage par statut
  const stats = {
    "en cours": projects.filter((p) => p.statut === "en cours").length,
    terminé: projects.filter((p) => p.statut === "terminé").length,
    "en retard": projects.filter((p) => p.statut === "en retard").length,
    archivé: projects.filter((p) => p.statut === "archivé").length,
  };

  // Projets en retard avec deadline dépassée
  const overdueLateProjects = projects.filter(
    (p) => p.statut === "en retard" && new Date(p.deadline) < today,
  );

  // Projets créés ce mois-ci
  const createdThisMonth = projects.filter((p) => {
    const created = new Date(p.createdAt);
    return (
      created.getMonth() === currentMonth &&
      created.getFullYear() === currentYear
    );
  }).length;

  // Projets en retard avec deadline passée ce mois-ci
  const lateThisMonth = projects.filter((p) => {
    if (p.statut !== "en retard") return false;
    const deadline = new Date(p.deadline);
    return (
      deadline < today &&
      deadline.getMonth() === currentMonth &&
      deadline.getFullYear() === currentYear
    );
  }).length;

  return (
    <div className=" container text-center mt-4">
      <h2>Dashboard</h2>
      <div>
        <h3 className="text-danger">Projets par statut</h3>
        <ul className="">
          <li>en cours : {stats["en cours"]}</li>
          <li>terminé : {stats["terminé"]}</li>
          <li>en retard : {stats["en retard"]}</li>
          <li>archivé : {stats["archivé"]}</li>
        </ul>
      </div>

      {overdueLateProjects.length > 0 && (
        <div
          style={{
            backgroundColor: "#ffcccc",
            padding: "1rem",
            margin: "1rem 0",
          }}
        >
          <h4>Alerte : Projets en retard avec deadline dépassée</h4>
          <ul>
            {overdueLateProjects.map((p) => (
              <li key={p.id}>
                {p.nom} - Deadline: {p.deadline}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <h3>Statistiques mensuelles</h3>
        <p>Projets créés ce mois-ci : {createdThisMonth}</p>
        <p>Projets en retard ce mois-ci : {lateThisMonth}</p>
      </div>
    </div>
  );
};

export default Dashboard;
