import { EmptyState, PetCard, NewPetCard } from "@/components";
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
        <h2 className="dashboard__title">Mis mascotas</h2>

        <div className="pets-grid">
          {pets.slice(0, 3).map((pet) => (
            <PetCard key={pet.id} {...pet} />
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
