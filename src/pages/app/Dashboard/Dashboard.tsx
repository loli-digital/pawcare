import { EmptyState, PetCard, NewPetCard } from "@/components";
import { PawPrint } from "lucide-react";
import { Link } from "react-router-dom";
import "./Dashboard.scss";

function Dashboard() {
  const pets = [
    {
      id: "1",
      name: "Luna",
      breed: "Mestiza",
      sex: "female" as const,
      age: 5,
      weight: 12,
    },
    {
      id: "2",
      name: "Milo",
      breed: "Labrador",
      sex: "male" as const,
      age: 3,
      weight: 25,
    },
  ];

  {/* Si es la primera vez que entra y/o no tiene mascotas registradas */}
  if (pets.length === 0) {
    return <EmptyState />;
  }

  return (
    <main className="dashboard">
      {/* Mascotas */}
      <section className="dashboard__pets">
        <h2 className="dashboard__title">
          <PawPrint
            className="dashboard__title-icon"
            size={30}
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>Mis mascotas</span>
        </h2>

        <div className="pets-grid">
          {pets.slice(0, 3).map((pet) => (
            <PetCard key={pet.id} {...pet} variant="dashboard" />
          ))}
          <NewPetCard />
        </div>

        <Link className="dashboard__link" to="/pets">
          Ver todas mis mascotas
        </Link>
      </section>
    </main>
  );
}
export default Dashboard;
