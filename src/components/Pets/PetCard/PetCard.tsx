import { Link } from "react-router-dom";
import "./PetCard.scss";

type PetCardProps = {
  id: string;
  name: string;
  breed: string;
  sex: "male" | "female";
  age: number;
  weight?: number;
  photo?: string;
  variant?: "dashboard" | "list";
};

export function PetCard({
  id,
  name,
  breed,
  sex,
  age,
  weight,
  photo,
  variant = "list",
}: PetCardProps) {
  return (
    <article className="pet-card">
      <div className="pet-card__photo">
        {photo ? (
          <img
            src={photo}
            alt={`Foto de ${name}`}
            className="pet-card__image"
          />
        ) : (
          <span className="pet-card__placeholder" aria-hidden="true">
            {name.charAt(0).toUpperCase()}
          </span>
        )}
      </div>

      <div className="pet-card__content">
        <div className="pet-card__heading">
          <h3 className="pet-card__name">{name}</h3>
          <p className="pet-card__summary">
            {sex === "male" ? "Macho" : "Hembra"} · {age}{" "}
            {age === 1 ? "año" : "años"}
          </p>
        </div>

        <p className="pet-card__breed">{breed || "Sin especificar"}</p>

        <div className="pet-card__weight">
          <span>Peso actual:</span>
          <strong>{weight != null ? `${weight} kg` : "Sin especificar"}</strong>
        </div>

        <div className="pet-card__actions">
          <Link
            className="pet-card__action pet-card__action--view"
            to={`/pets/${id}`}
          >
            Ver ficha
          </Link>
          {variant === "list" && (
            <Link
              className="pet-card__action pet-card__action--edit"
              to={`/pets/${id}/edit`}
            >
              Editar
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
