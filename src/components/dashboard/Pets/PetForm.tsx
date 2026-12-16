import type { SyntheticEvent } from "react";
import type { PetFormData } from "@/types/pet.types";
import { Button } from "@/components";

type PetFormProps = {
  mode: "basic" | "full";
  initialValues?: PetFormData;
  onSubmit: (data: PetFormData) => void | Promise<void>;
};

export function PetForm({ mode, initialValues, onSubmit }: PetFormProps) {
  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const weightValue = String(formData.get("weight") ?? "");

    const data: PetFormData = {
      name: String(formData.get("name") ?? "").trim(),
      species: String(formData.get("species") ?? ""),
      birthDate: String(formData.get("birthDate") ?? ""),

      ...(mode === "full" && {
        breed: String(formData.get("breed") ?? ""),
        sex: String(formData.get("sex") ?? ""),
        weight: weightValue === "" ? null : Number(weightValue),
        color: String(formData.get("color") ?? ""),
        microchip: String(formData.get("microchip") ?? ""),
        sterilized: formData.get("sterilized") === "on",
        allergies: String(formData.get("allergies") ?? ""),
        medications: String(formData.get("medications") ?? ""),
        clinic: String(formData.get("clinic") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        notes: String(formData.get("notes") ?? ""),
      }),
    };

    const photo = formData.get("photo");

    if (photo instanceof File && photo.size > 0) {
      data.photo = photo;
    }

    await onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit}>
      <fieldset>
        <legend>Información básica</legend>

        <div>
          <label htmlFor="name">Nombre</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Luna"
            defaultValue={initialValues?.name ?? ""}
            required
          />
        </div>

        <div>
          <label htmlFor="species">Especie</label>
          <select
            id="species"
            name="species"
            defaultValue={initialValues?.species ?? ""}
            required
          >
            <option value="">Selecciona una especie</option>
            <option value="dog">Perro</option>
            <option value="cat">Gato</option>
            <option value="rabbit">Conejo</option>
            <option value="bird">Ave</option>
            <option value="other">Otro</option>
          </select>
        </div>

        <div>
          <label htmlFor="birthDate">Fecha de nacimiento</label>
          <input id="birthDate" name="birthDate" type="date" />
        </div>

        <div>
          <label htmlFor="photo">Foto</label>
          <input id="photo" name="photo" type="file" accept="image/*" />
        </div>
      </fieldset>

      {mode === "full" && (
        <>
          <fieldset>
            <legend>Características</legend>

            <div>
              <label htmlFor="breed">Raza</label>
              <input id="breed" name="breed" type="text" />
            </div>

            <div>
              <label htmlFor="sex">Sexo</label>
              <select id="sex" name="sex">
                <option value="">Selecciona</option>
                <option value="male">Macho</option>
                <option value="female">Hembra</option>
              </select>
            </div>

            <div>
              <label htmlFor="weight">Peso (kg)</label>
              <input
                id="weight"
                name="weight"
                type="number"
                min="0"
                step="0.1"
                defaultValue={initialValues?.weight ?? ""}
              />
            </div>

            <div>
              <label htmlFor="color">Color</label>
              <input id="color" name="color" type="text" />
            </div>
          </fieldset>

          <fieldset>
            <legend>Salud</legend>

            <div>
              <label htmlFor="microchip">Microchip</label>
              <input id="microchip" name="microchip" type="text" />
            </div>

            <div>
              <label>
                <input
                  type="checkbox"
                  name="sterilized"
                />
                Esterilizado/a
              </label>
            </div>

            <div>
              <label htmlFor="allergies">Alergias</label>
              <textarea id="allergies" name="allergies" rows={3} />
            </div>

            <div>
              <label htmlFor="medications">Medicación</label>
              <textarea id="medications" name="medications" rows={3} />
            </div>
          </fieldset>

          <fieldset>
            <legend>Veterinario</legend>

            <div>
              <label htmlFor="clinic">Clínica veterinaria</label>
              <input id="clinic" name="clinic" type="text" />
            </div>

            <div>
              <label htmlFor="phone">Teléfono</label>
              <input id="phone" name="phone" type="tel" />
            </div>
          </fieldset>

          <fieldset>
            <legend>Observaciones</legend>

            <textarea
              id="notes"
              name="notes"
              rows={5}
              placeholder="Información adicional de interés..."
            />
          </fieldset>
        </>
      )}

      <Button>
        {mode === "basic" ? "Guardar mascota" : "Guardar cambios"}
      </Button>
    </form>
  );
}
