import "./PetFormSkeleton.scss";

const basicFields = Array.from({ length: 4 }, (_, index) => index);
const fullSections = [
  { id: "characteristics", fieldCount: 4 },
  { id: "health", fieldCount: 4 },
  { id: "veterinarian", fieldCount: 2 },
];

export interface PetFormSkeletonProps {
  mode: "basic" | "full";
}

export function PetFormSkeleton({ mode }: PetFormSkeletonProps) {
  return (
    <main className="pet-form-skeleton" aria-busy="true">
      <span className="pet-form-skeleton__status" role="status">
        Cargando formulario de mascota...
      </span>

      <div className="pet-form-skeleton__card" aria-hidden="true">
        <section className="pet-form-skeleton__section">
          <div className="pet-form-skeleton__line pet-form-skeleton__legend" />
          <div className="pet-form-skeleton__fields">
            {basicFields.map((field) => (
              <div className="pet-form-skeleton__field" key={field}>
                <div className="pet-form-skeleton__line pet-form-skeleton__label" />
                {field === 3 ? (
                  <div className="pet-form-skeleton__file-control">
                    <div className="pet-form-skeleton__line pet-form-skeleton__file-button" />
                    <div className="pet-form-skeleton__line pet-form-skeleton__file-name" />
                  </div>
                ) : (
                  <div className="pet-form-skeleton__line pet-form-skeleton__control" />
                )}
              </div>
            ))}
          </div>
        </section>

        {mode === "full" && (
          <>
            {fullSections.map((section) => (
              <section
                className="pet-form-skeleton__section"
                key={section.id}
              >
                <div className="pet-form-skeleton__line pet-form-skeleton__legend" />
                <div className="pet-form-skeleton__fields">
                  {Array.from(
                    { length: section.fieldCount },
                    (_, fieldIndex) => (
                      <div
                        className="pet-form-skeleton__field"
                        key={`${section.id}-${fieldIndex}`}
                      >
                        <div className="pet-form-skeleton__line pet-form-skeleton__label" />
                        <div className="pet-form-skeleton__line pet-form-skeleton__control" />
                      </div>
                    ),
                  )}
                </div>
              </section>
            ))}

            <section className="pet-form-skeleton__section">
              <div className="pet-form-skeleton__line pet-form-skeleton__legend" />
              <div className="pet-form-skeleton__field">
                <div className="pet-form-skeleton__line pet-form-skeleton__label" />
                <div className="pet-form-skeleton__line pet-form-skeleton__control pet-form-skeleton__control--textarea" />
              </div>
            </section>
          </>
        )}

        <div className="pet-form-skeleton__actions">
          <div className="pet-form-skeleton__line pet-form-skeleton__submit" />
        </div>
      </div>
    </main>
  );
}