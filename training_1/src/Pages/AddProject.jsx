import { useForm } from "react-hook-form";
// zodResolver ---> onnecteur qui permet d'utiliser Zod avec React Hook Form pour la validation
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { addProject } from "../api";
import { useState } from "react";
// Crée un schéma de validation pour un objet avec plusieurs propriétés
const schema = z.object({
  nom: z
    .string()
    .min(3, "Le nom doit contenir au moins 3 caractères")
    .regex(/^[A-Z]/, "Le nom doit commencer par une majuscule"),
  statut: z.string().min(1, "Le statut est requis"),
  priorité: z.string().min(1, "La priorité est requise"),
  deadline: z.string().min(1, "La deadline est requise"),
});
function AddProject() {
  const navigate = useNavigate();

  // register : Fonction pour enregistrer un champ input dans le formulaire
  //  handleSubmit : Fonction qui gère la soumission (valide d'abord, puis exécute le callback)
  // errors : Objet contenant les erreurs de validation (extrait de formState)
  // useForm({ resolver: zodResolver(schema) }) : Configure le formulaire pour utiliser Zod comme validateur
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      await addProject(data);
      navigate("/projects");
    } catch (err) {
      alert("Erreur lors de l'ajout du projet. Veuillez réessayer.");
    }
  };
  return (
    <div className="container text-center">
      <h2 className="mb-4">Ajouter un projet</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="card p-4 shadow-sm">
        {/* Nom */}
        <div className="mb-3">
          <label className="form-label">Nom :</label>
          <input
            className={`form-control ${errors.nom ? "is-invalid" : ""}`}
            {...register("nom")}
          />
          {errors.nom && (
            <div className="invalid-feedback">{errors.nom.message}</div>
          )}
        </div>

        {/* Statut */}
        <div className="mb-3">
          <label className="form-label">Statut :</label>
          <select
            className={`form-select ${errors.statut ? "is-invalid" : ""}`}
            {...register("statut")}
          >
            <option value="">Sélectionnez</option>
            <option value="en cours">En cours</option>
            <option value="terminé">Terminé</option>
            <option value="en retard">En retard</option>
            <option value="archivé">Archivé</option>
          </select>
          {errors.statut && (
            <div className="invalid-feedback">{errors.statut.message}</div>
          )}
        </div>

        {/* Priorité */}
        <div className="mb-3">
          <label className="form-label">Priorité :</label>
          <select
            className={`form-select ${errors.priorité ? "is-invalid" : ""}`}
            {...register("priorité")}
          >
            <option value="">Sélectionnez</option>
            <option value="haute">Haute</option>
            <option value="moyenne">Moyenne</option>
            <option value="basse">Basse</option>
          </select>
          {errors.priorité && (
            <div className="invalid-feedback">{errors.priorité.message}</div>
          )}
        </div>

        {/* Deadline */}
        <div className="mb-3">
          <label className="form-label">Deadline :</label>
          <input
            type="date"
            className={`form-control ${errors.deadline ? "is-invalid" : ""}`}
            {...register("deadline")}
          />
          {errors.deadline && (
            <div className="invalid-feedback">{errors.deadline.message}</div>
          )}
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Ajouter
        </button>
      </form>
    </div>
  );
}

export default AddProject;
