import "./PetPageSkeleton.scss";

const petCards = Array.from({ length: 3 }, (_, index) => index);

export function PetPageSkeleton() {
  return (
    <main className="pet-page-skeleton" aria-busy="true">
      <span className="pet-page-skeleton__status" role="status">
        Cargando mascotas...
      </span>

      <div className="pet-page-skeleton__content" aria-hidden="true">
        <header className="pet-page-skeleton__header">
          <div className="pet-page-skeleton__line pet-page-skeleton__title" />
          <div className="pet-page-skeleton__line pet-page-skeleton__action" />
        </header>

        <div className="pet-page-skeleton__grid">
          {petCards.map((card) => (
            <article className="pet-page-skeleton__card" key={card}>
              <div className="pet-page-skeleton__line pet-page-skeleton__image" />

              <div className="pet-page-skeleton__body">
                <div className="pet-page-skeleton__line pet-page-skeleton__name" />

                <dl className="pet-page-skeleton__details">
                  {Array.from({ length: 4 }, (_, detail) => (
                    <div
                      className="pet-page-skeleton__detail"
                      key={`${card}-${detail}`}
                    >
                      <div className="pet-page-skeleton__line pet-page-skeleton__label" />
                      <div className="pet-page-skeleton__line pet-page-skeleton__value" />
                    </div>
                  ))}
                </dl>

                <div className="pet-page-skeleton__line pet-page-skeleton__button" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}