export interface PetFormData {
  name: string;
  species: string;
  birthDate?: string;
  photo?: File | null;

  // Características
  breed?: string;
  sex?: string;
  weight?: number | null;
  color?: string;

  // Salud
  microchip?: string;
  sterilized?: boolean;
  allergies?: string;
  medications?: string;

  // Clínica veterinaria
  clinic?: string;
  phone?: string;

  // Observaciones
  notes?: string;
}