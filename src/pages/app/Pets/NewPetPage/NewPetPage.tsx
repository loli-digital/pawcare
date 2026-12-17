import { PetForm } from "@/components";
import type { PetFormData } from "@/types/pet.types";
import "./NewPetPage.scss";

function NewPetPage() {
  const handleCreatePet = async (data: PetFormData) => {
    console.log("Nueva mascota:", data);

    // Aquí van los datos de las BBDD
  };
  return (
    <main className="new-pet-page">
      <div className="new-pet-page__content">
        <h1 className="new-pet-page__title">Añade una mascota</h1>
        <PetForm mode="basic" onSubmit={handleCreatePet} />
      </div>
    </main>
  );
}
export default NewPetPage;
