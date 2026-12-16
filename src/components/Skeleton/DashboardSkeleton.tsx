import "./DashboardSkeleton.scss";

const summaryCards = Array.from({ length: 4 }, (_, index) => index);
const chartBars = Array.from({ length: 7 }, (_, index) => index);
const appointmentRows = Array.from({ length: 3 }, (_, index) => index);
const medicationRows = Array.from({ length: 2 }, (_, index) => index);
const reminderRows = Array.from({ length: 3 }, (_, index) => index);
const activityRows = Array.from({ length: 3 }, (_, index) => index);
const quickActions = Array.from({ length: 4 }, (_, index) => index);

export function DashboardSkeleton() {
  return (
    <main className="dashboard-skeleton" aria-busy="true">
      <span className="dashboard-skeleton__status" role="status">
        Cargando dashboard...
      </span>

      <div className="dashboard-skeleton__content" aria-hidden="true">
        <header className="dashboard-skeleton__header">
          <div className="dashboard-skeleton__header-copy">
            <div className="dashboard-skeleton__line dashboard-skeleton__title" />
            <div className="dashboard-skeleton__line dashboard-skeleton__subtitle" />
          </div>
          <div className="dashboard-skeleton__line dashboard-skeleton__header-action" />
        </header>

        <section className="dashboard-skeleton__summary">
          {summaryCards.map((card) => (
            <article
              className="dashboard-skeleton__surface dashboard-skeleton__summary-card"
              key={card}
            >
              <div className="dashboard-skeleton__summary-heading">
                <div className="dashboard-skeleton__line dashboard-skeleton__summary-icon" />
                <div className="dashboard-skeleton__line dashboard-skeleton__label" />
              </div>
              <div className="dashboard-skeleton__line dashboard-skeleton__summary-value" />
              <div className="dashboard-skeleton__line dashboard-skeleton__caption" />
            </article>
          ))}
        </section>

        <div className="dashboard-skeleton__grid">
          <section className="dashboard-skeleton__surface dashboard-skeleton__weight">
            <div className="dashboard-skeleton__card-header">
              <div className="dashboard-skeleton__line dashboard-skeleton__card-title" />
              <div className="dashboard-skeleton__line dashboard-skeleton__filter" />
            </div>
            <div className="dashboard-skeleton__weight-summary">
              <div className="dashboard-skeleton__line dashboard-skeleton__weight-value" />
              <div className="dashboard-skeleton__line dashboard-skeleton__caption" />
            </div>
            <div className="dashboard-skeleton__chart">
              <div className="dashboard-skeleton__chart-axis">
                {chartBars.slice(0, 4).map((tick) => (
                  <div
                    className="dashboard-skeleton__line dashboard-skeleton__axis-tick"
                    key={tick}
                  />
                ))}
              </div>
              <div className="dashboard-skeleton__chart-bars">
                {chartBars.map((bar) => (
                  <div
                    className="dashboard-skeleton__line dashboard-skeleton__chart-bar"
                    key={bar}
                  />
                ))}
              </div>
            </div>
          </section>

          <section className="dashboard-skeleton__surface dashboard-skeleton__appointments">
            <div className="dashboard-skeleton__card-header">
              <div className="dashboard-skeleton__line dashboard-skeleton__card-title" />
              <div className="dashboard-skeleton__line dashboard-skeleton__header-action" />
            </div>
            <div className="dashboard-skeleton__list">
              {appointmentRows.map((row) => (
                <div className="dashboard-skeleton__list-row" key={row}>
                  <div className="dashboard-skeleton__line dashboard-skeleton__avatar" />
                  <div className="dashboard-skeleton__row-copy">
                    <div className="dashboard-skeleton__line dashboard-skeleton__row-title" />
                    <div className="dashboard-skeleton__line dashboard-skeleton__row-detail" />
                  </div>
                  <div className="dashboard-skeleton__line dashboard-skeleton__row-date" />
                </div>
              ))}
            </div>
          </section>

          <section className="dashboard-skeleton__surface dashboard-skeleton__medication">
            <div className="dashboard-skeleton__card-header">
              <div className="dashboard-skeleton__line dashboard-skeleton__card-title" />
              <div className="dashboard-skeleton__line dashboard-skeleton__header-action" />
            </div>
            <div className="dashboard-skeleton__list">
              {medicationRows.map((row) => (
                <div className="dashboard-skeleton__list-row" key={row}>
                  <div className="dashboard-skeleton__line dashboard-skeleton__avatar dashboard-skeleton__avatar--small" />
                  <div className="dashboard-skeleton__row-copy">
                    <div className="dashboard-skeleton__line dashboard-skeleton__row-title" />
                    <div className="dashboard-skeleton__line dashboard-skeleton__row-detail" />
                  </div>
                  <div className="dashboard-skeleton__line dashboard-skeleton__row-status" />
                </div>
              ))}
            </div>
          </section>

          <section className="dashboard-skeleton__surface dashboard-skeleton__quick-actions">
            <div className="dashboard-skeleton__card-header">
              <div className="dashboard-skeleton__line dashboard-skeleton__card-title" />
            </div>
            <div className="dashboard-skeleton__action-grid">
              {quickActions.map((action) => (
                <div className="dashboard-skeleton__quick-action" key={action}>
                  <div className="dashboard-skeleton__line dashboard-skeleton__action-icon" />
                  <div className="dashboard-skeleton__line dashboard-skeleton__row-title" />
                </div>
              ))}
            </div>
          </section>

          <section className="dashboard-skeleton__surface dashboard-skeleton__nutrition">
            <div className="dashboard-skeleton__card-header">
              <div className="dashboard-skeleton__line dashboard-skeleton__card-title" />
            </div>
            <div className="dashboard-skeleton__nutrition-content">
              <div className="dashboard-skeleton__line dashboard-skeleton__nutrition-illustration" />
              <div className="dashboard-skeleton__row-copy">
                <div className="dashboard-skeleton__line dashboard-skeleton__row-title" />
                <div className="dashboard-skeleton__line dashboard-skeleton__row-detail" />
                <div className="dashboard-skeleton__line dashboard-skeleton__progress" />
              </div>
            </div>
          </section>

          <section className="dashboard-skeleton__surface dashboard-skeleton__reminders">
            <div className="dashboard-skeleton__card-header">
              <div className="dashboard-skeleton__line dashboard-skeleton__card-title" />
              <div className="dashboard-skeleton__line dashboard-skeleton__header-action" />
            </div>
            <div className="dashboard-skeleton__list">
              {reminderRows.map((row) => (
                <div className="dashboard-skeleton__list-row" key={row}>
                  <div className="dashboard-skeleton__line dashboard-skeleton__check" />
                  <div className="dashboard-skeleton__row-copy">
                    <div className="dashboard-skeleton__line dashboard-skeleton__row-title" />
                    <div className="dashboard-skeleton__line dashboard-skeleton__row-detail" />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="dashboard-skeleton__surface dashboard-skeleton__activity">
            <div className="dashboard-skeleton__card-header">
              <div className="dashboard-skeleton__line dashboard-skeleton__card-title" />
            </div>
            <div className="dashboard-skeleton__list">
              {activityRows.map((row) => (
                <div className="dashboard-skeleton__list-row" key={row}>
                  <div className="dashboard-skeleton__line dashboard-skeleton__activity-marker" />
                  <div className="dashboard-skeleton__row-copy">
                    <div className="dashboard-skeleton__line dashboard-skeleton__row-title" />
                    <div className="dashboard-skeleton__line dashboard-skeleton__row-detail" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}