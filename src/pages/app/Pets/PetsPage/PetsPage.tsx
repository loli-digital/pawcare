import { NewPetCard, PetCard } from "@/components";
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
        <h1 className="pets-page__title">Mis mascotas</h1>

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
