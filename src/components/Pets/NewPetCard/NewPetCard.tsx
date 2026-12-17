import { Link } from "react-router-dom";
import "./NewPetCard.scss";

export function NewPetCard() {
  return (
    <Link className="new-pet-card" to="/pets/new">
      <span className="new-pet-card__icon" aria-hidden="true">
        +
      </span>
      <span className="new-pet-card__label">Añadir mascota</span>
    </Link>
  );
}