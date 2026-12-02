import "./TermsPage.scss";

const TermsPage = () => {
  return (
    <main className="terms">
      <div className="container">
        <header className="terms__header">
          <h1 className="terms__title">Términos y condiciones</h1>

          <p className="terms__description">
            Última actualización: noviembre de 2026
          </p>
        </header>

        <section className="terms__section">
          <h2>1. Aceptación de los términos</h2>

          <p>
            Al acceder y utilizar PawCare, aceptas los presentes términos y
            condiciones de uso. Si no estás de acuerdo con alguno de ellos,
            debes abstenerte de utilizar la aplicación.
          </p>
        </section>

        <section className="terms__section">
          <h2>2. Descripción del servicio</h2>

          <p>
            PawCare es una herramienta digital diseñada para ayudar a los
            propietarios de mascotas a organizar información relacionada con su
            salud, incluyendo perfiles de mascotas, historial médico, peso,
            medicación, citas veterinarias y recordatorios.
          </p>
        </section>

        <section className="terms__section">
          <h2>3. Uso responsable</h2>

          <p>
            El usuario se compromete a utilizar la aplicación de forma
            responsable y conforme a la legislación aplicable, evitando
            introducir información falsa, engañosa o que pueda perjudicar a
            terceros.
          </p>
        </section>

        <section className="terms__section">
          <h2>4. Información veterinaria</h2>

          <p>
            PawCare es una herramienta de organización y seguimiento. La
            información mostrada en la plataforma no constituye asesoramiento
            veterinario profesional ni sustituye las recomendaciones de un
            veterinario cualificado.
          </p>
        </section>

        <section className="terms__section">
          <h2>5. Cuentas de usuario</h2>

          <p>
            Cada usuario es responsable de mantener la confidencialidad de sus
            credenciales de acceso y de cualquier actividad realizada desde su
            cuenta.
          </p>
        </section>

        <section className="terms__section">
          <h2>6. Disponibilidad del servicio</h2>

          <p>
            Se realizarán esfuerzos razonables para mantener la disponibilidad
            de la plataforma. No obstante, PawCare no garantiza un acceso
            ininterrumpido ni libre de errores.
          </p>
        </section>

        <section className="terms__section">
          <h2>7. Propiedad intelectual</h2>

          <p>
            Todos los contenidos, diseños, logotipos y elementos visuales de
            PawCare son propiedad de sus respectivos titulares y están
            protegidos por la legislación aplicable en materia de propiedad
            intelectual.
          </p>
        </section>

        <section className="terms__section">
          <h2>8. Modificaciones</h2>

          <p>
            PawCare podrá actualizar los presentes términos y condiciones cuando
            resulte necesario para mejorar el servicio o adaptarse a cambios
            normativos.
          </p>
        </section>

        <section className="terms__section">
          <h2>9. Contacto</h2>

          <p>
            Si tienes cualquier consulta relacionada con estos términos y
            condiciones, puedes contactar a través de la página de contacto de
            la aplicación.
          </p>
        </section>
      </div>
    </main>
  );
};

export default TermsPage;
