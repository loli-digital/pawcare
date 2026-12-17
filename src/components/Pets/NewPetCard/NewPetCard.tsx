import { Link } from "react-router-dom";
import { PawPrint } from "lucide-react";
import "./NewPetCard.scss";

export function NewPetCard() {
  return (
    <article className="new-pet-card">
      <span className="new-pet-card__icon" aria-hidden="true">
        <PawPrint size={28} strokeWidth={1.8} />
      </span>
      <h3 className="new-pet-card__label">Añadir nueva mascota</h3>
      <p className="new-pet-card__description">
        Registra un perro, gato u otro animal para iniciar su seguimiento médico.
      </p>
      <Link className="new-pet-card__action" to="/pets/new">
        Registrar ahora
      </Link>
    </article>
  );
}