import { PetForm } from "@/components";
import type { PetFormData } from "@/types/pet.types";
import "./EditPetPage.scss";

function EditPetPage() {
  const pet: PetFormData = {
    name: "Luna",
    species: "dog",
    birthDate: "2020-05-10",
    breed: "Mestiza",
    sex: "female",
    weight: 12,
    sterilized: true,
    allergies: "Pollo",
  };

  const handleUpdatePet = async (data: PetFormData) => {
    console.log("Mascota actualizada:", data);

    // Aquí actualizaremos los datos en Firebase
  };

  return (
    <main className="edit-pet-page">
      <div className="edit-pet-page__content">
        <h1 className="edit-pet-page__title">Editar perfil de mascota</h1>

        <PetForm mode="full" initialValues={pet} onSubmit={handleUpdatePet} />
      </div>
    </main>
  );
}
export default EditPetPage;
