import { useState, useEffect } from "react";

import { Link } from "react-router-dom";
import { getProjects } from "../api";
function Projects() {
  const [projects, setProjects] = useState([]);
  const [filters, setFilters] = useState({
    statut: "",
    priorite: "",
    search: "",
  });
  const [filtered, setFiltered] = useState([]);

  const statuts = ["en cours", "terminé", "en retard", "archivé"];
  const priorites = ["haute", "moyenne", "basse"];
  const loadProjects = async () => {
    try {
      const data = await getProjects();
      setProjects(data);
    } catch (err) {
      alert("Erreur lors du chargement des projet ");
    }
  };
  // Chargement initial
  useEffect(() => {
    loadProjects();
  }, []);

  // Appliquer les filtres
  useEffect(() => {
    // On commence par supposer que tous les projets sont affichés.
    let result = projects;
    // EEtape 3 => Filtrage par statut Que fait .filter() ? filter() crée un nouveau tableau contenant uniquement les éléments qui respectent la condition.
    if (filters.statut) {
      // On garde seulement les projets dont p.statut est égal au statut sélectionné.
      result = result.filter((p) => p.statut === filters.statut);
    }
    // Etape 4 : Filtrage par priorité
    if (filters.priorite) {
      result = result.filter((p) => p.priorité === filters.priorite);
    }
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      result = result.filter((p) => p.nom.toLowerCase().includes(searchTerm));
    }
    setFiltered(result);
    // code de ce useEffect s'execute a chaque fois que les filtres ou la liste des projets change pour mettre a jour la liste affichee
  }, [filters, projects]);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Liste des projets</h2>
      <div className="col-12">
        <label className="form-label">Rechercher un projet</label>
        <input
          type="text"
          className="form-control"
          placeholder="Nom du projet..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
      </div>
      {/* Filtres Bootstrap */}
      <div className="row mb-3">
        <div className="col-md-4">
          <label className="form-label">Statut</label>
          <select
            className="form-select"
            value={filters.statut}
            onChange={(e) => setFilters({ ...filters, statut: e.target.value })}
          >
            <option value="">Tous</option>
            {statuts.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label">Priorité</label>
          <select
            className="form-select"
            value={filters.priorite}
            onChange={(e) =>
              setFilters({ ...filters, priorite: e.target.value })
            }
          >
            <option value="">Toutes</option>
            {priorites.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tableau Bootstrap */}
      {filtered.length === 0 ? (
        <div className="alert alert-warning">
          Aucun projet ne correspond aux filtres.
        </div>
      ) : (
        <table className="table table-striped table-hover table-bordered shadow-sm">
          <thead className="table-dark">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Nom</th>
              <th scope="col">Statut</th>
              <th scope="col">Priorité</th>
              <th scope="col">Deadline</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, index) => (
              <tr key={p.id}>
                <th scope="row">{index + 1}</th>
                <td>
                  <Link
                    to={`/projects/${p.id}`}
                    className="text-decoration-none fw-bold"
                  >
                    {p.nom}
                  </Link>
                </td>
                <td>{p.statut}</td>
                <td>
                  <span
                    className={`badge ${
                      p.priorité === "haute"
                        ? "bg-danger"
                        : p.priorité === "moyenne"
                          ? "bg-warning text-dark"
                          : "bg-success"
                    }`}
                  >
                    {p.priorité}
                  </span>
                </td>
                <td>{p.deadline}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Projects;
