import "./EmptyState.scss";
import { Link } from "react-router-dom";

export function EmptyState(){
    return(
        <section className="empty-state" aria-labelledby="empty-state-title">
          <h1 className="empty-state__title" id="empty-state-title">
            ¡Te damos la bienvenida a PawCare!
          </h1>
          <p className="empty-state__description">
            Todavía no tienes mascotas registradas
          </p>
          <Link className="empty-state__action" to="/pets/new">
            Añadir primera mascota
          </Link>
        </section>
    );
}