import { Link } from "react-router-dom";
import "./PetCard.scss";

interface PetCardProps {
  id: string;
  name: string;
  breed: string;
  sex: "male" | "female";
  age: number;
  weight?: number;
  photo?: string;
}

export function PetCard({
  id,
  name,
  breed,
  sex,
  age,
  weight,
  photo,
}: PetCardProps) {
  return (
    <article className="pet-card">
      {photo && (
        <img
          src={photo}
          alt={`Foto de ${name}`}
          className="pet-card__image"
        />
      )}

      <div className="pet-card__content">
        <h3>{name}</h3>

        <dl>
          <div>
            <dt>Raza:</dt>
            <dd>{breed || "Sin especificar"}</dd>
          </div>

          <div>
            <dt>Sexo:</dt>
            <dd>{sex === "male" ? "Macho" : "Hembra"}</dd>
          </div>

          <div>
            <dt>Edad:</dt>
            <dd>{age} años</dd>
          </div>

          <div>
            <dt>Peso:</dt>
            <dd>
              {weight != null ? `${weight} kg` : "Sin especificar"}
            </dd>
          </div>
        </dl>

        <Link
          to={`/pets/${id}/edit`}
          className="pet-card__edit"
        >
          Editar perfil
        </Link>
      </div>
    </article>
  );
}