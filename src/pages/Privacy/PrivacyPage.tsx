import "./PrivacyPage.scss";

const PrivacyPage = () => {
  return (
    <main className="privacy">
      <div className="container">
        <header className="privacy__header">
          <h1 className="privacy__title">Política de privacidad</h1>

          <p className="privacy__description">
            Última actualización: noviembre de 2026
          </p>
        </header>

        <section className="privacy__section">
          <h2>1. Información recopilada</h2>

          <p>
            PawCare recopila únicamente la información necesaria para ofrecer
            sus funcionalidades. Esto puede incluir datos de la cuenta de
            usuario y la información que el usuario decida registrar sobre sus
            mascotas.
          </p>
        </section>

        <section className="privacy__section">
          <h2>2. Uso de la información</h2>

          <p>
            La información recopilada se utiliza exclusivamente para prestar los
            servicios ofrecidos por la aplicación, permitir la gestión de las
            mascotas registradas y mejorar la experiencia de uso.
          </p>
        </section>

        <section className="privacy__section">
          <h2>3. Almacenamiento y seguridad</h2>

          <p>
            Se aplican medidas razonables para proteger la información frente a
            accesos no autorizados, pérdidas o alteraciones accidentales.
          </p>
        </section>

        <section className="privacy__section">
          <h2>4. Compartición de datos</h2>

          <p>
            PawCare no vende ni comparte información personal con terceros salvo
            cuando sea necesario para el funcionamiento técnico del servicio o
            cuando exista una obligación legal.
          </p>
        </section>

        <section className="privacy__section">
          <h2>5. Conservación de los datos</h2>

          <p>
            Los datos se conservarán mientras la cuenta permanezca activa o
            durante el tiempo necesario para cumplir con las obligaciones
            legales aplicables.
          </p>
        </section>

        <section className="privacy__section">
          <h2>6. Derechos del usuario</h2>

          <p>
            El usuario puede solicitar el acceso, rectificación, actualización o
            eliminación de los datos asociados a su cuenta cuando corresponda.
          </p>
        </section>

        <section className="privacy__section">
          <h2>7. Cookies y tecnologías similares</h2>

          <p>
            PawCare puede utilizar cookies o tecnologías similares para mejorar
            la experiencia de navegación y el funcionamiento de la aplicación.
          </p>
        </section>

        <section className="privacy__section">
          <h2>8. Cambios en esta política</h2>

          <p>
            Esta política de privacidad puede actualizarse periódicamente para
            reflejar cambios en el servicio o en la normativa aplicable.
          </p>
        </section>

        <section className="privacy__section">
          <h2>9. Contacto</h2>

          <p>
            Si tienes cualquier consulta relacionada con esta política de
            privacidad, puedes ponerte en contacto a través de la página de
            contacto de la aplicación.
          </p>
        </section>
      </div>
    </main>
  );
};

export default PrivacyPage;