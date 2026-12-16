import { Link } from "react-router-dom";
import { Button } from "@/components";
import "./Login.scss";

function Login() {
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
  e.preventDefault();
};

  return (
    <main className="login">
      <section className="login__card" aria-labelledby="login-title">
        <header className="login__header">
          <h2 id="login-title" className="login__title">
            Iniciar sesión
          </h2>
          <p className="login__description">
            Cuida y gestiona la salud de tus mascotas
          </p>
        </header>

        <Button
          className="login__google-button"
          variant="outline"
          fullWidth
          type="button"
        >
          <svg
            className="login__google-icon"
            viewBox="0 0 48 48"
            role="img"
            aria-label="Google"
          >
            <path
              fill="#4285F4"
              d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"
            />
            <path
              fill="#34A853"
              d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"
            />
            <path
              fill="#FBBC05"
              d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8l6.8-5.3Z"
            />
            <path
              fill="#EA4335"
              d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8A19.4 19.4 0 0 0 24 4 20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12Z"
            />
          </svg>
          Continuar con Google
        </Button>

        <div className="login__divider" aria-hidden="true">
          <span>o</span>
        </div>

        <form className="login__form" onSubmit={handleSubmit}>
          <div className="login__field">
            <label htmlFor="login-email">Correo electrónico</label>
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="tu@email.com"
              required
            />
          </div>

          <div className="login__field">
            <label htmlFor="login-password">Contraseña</label>
            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Introduce tu contraseña"
              required
            />
          </div>

          <Button className="login__submit" fullWidth type="submit">
            Iniciar sesión
          </Button>
        </form>

        <p className="login__register">
          ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
        </p>
      </section>
    </main>
  );
}

export default Login;