import { NewPetCard, PetCard } from "@/components";
import { PawPrint } from "lucide-react";
import "./PetsPage.scss";

export function PetsPage() {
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
  
  return (
    <section className="pets-page">
      <div className="pets-page__content">
        <h1 className="pets-page__title">
          <PawPrint
            className="pets-page__title-icon"
            size={30}
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>Mis mascotas</span>
        </h1>
        <p className="pets-page__description">
          Gestiona toda la información, fichas clínicas y seguimiento de tus mascotas
        </p>

        <div className="pets-grid">
          {pets.map((pet) => (
            <PetCard key={pet.id} {...pet} />
          ))}
          <NewPetCard />
        </div>
      </div>
    </section>
  );
}
export default PetsPage;
