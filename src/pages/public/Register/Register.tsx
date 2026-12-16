import { useState } from "react";
import type { FormEvent } from "react";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components";
import "./Register.scss";

interface RegisterFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

type RegisterField = keyof RegisterFormValues;
type RegisterErrors = Partial<Record<RegisterField | "terms", string>>;

const initialValues: RegisterFormValues = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function validateForm(
  values: RegisterFormValues,
  acceptedTerms: boolean,
): RegisterErrors {
  const errors: RegisterErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Introduce tu nombre completo.";
  }

  if (!values.email.trim()) {
    errors.email = "Introduce tu correo electrónico.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Introduce un correo electrónico válido.";
  }

  if (!values.password) {
    errors.password = "Introduce una contraseña.";
  } else if (
    values.password.length < 8 ||
    !/[a-z]/.test(values.password) ||
    !/[A-Z]/.test(values.password) ||
    !/\d/.test(values.password)
  ) {
    errors.password =
      "Usa al menos 8 caracteres, una mayúscula, una minúscula y un número.";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Confirma tu contraseña.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Las contraseñas no coinciden.";
  }

  if (!acceptedTerms) {
    errors.terms = "Debes aceptar los términos y la política de privacidad.";
  }

  return errors;
}

function Register() {
  const [values, setValues] = useState(initialValues);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<RegisterField, boolean>>>(
    {},
  );
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState("");

  const errors = validateForm(values, acceptedTerms);
  const isFormInvalid = Object.keys(errors).length > 0;

  const handleChange = (field: RegisterField, value: string) => {
    setValues((currentValues) => ({ ...currentValues, [field]: value }));
    setSubmissionMessage("");
  };

  const handleBlur = (field: RegisterField) => {
    setTouched((currentTouched) => ({ ...currentTouched, [field]: true }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({
      fullName: true,
      email: true,
      password: true,
      confirmPassword: true,
    });

    if (isFormInvalid) return;

    setIsSubmitting(true);
    setSubmissionMessage("");

    try {
      await new Promise<void>((resolve) => {
        window.setTimeout(resolve, 600);
      });
      setSubmissionMessage(
        "Los datos son válidos, pero la creación de cuentas aún no está conectada.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldError = (field: RegisterField) =>
    touched[field] ? errors[field] : undefined;

  return (
    <main className="register">
      <section className="register__card" aria-labelledby="register-title">
        <Link className="register__brand" to="/" aria-label="PawCare, inicio">
          <img src="/pawcare-logo.svg" alt="PawCare" />
          <span>PawCare</span>
        </Link>

        <header className="register__header">
          <h1 id="register-title" className="register__title">
            Crea tu cuenta
          </h1>
          <p className="register__description">
            Empieza a gestionar la salud y el bienestar de tus mascotas desde un
            único lugar.
          </p>
        </header>

        <form className="register__form" onSubmit={handleSubmit} noValidate>
          <div className="register__field">
            <label htmlFor="register-full-name">Nombre completo</label>
            <input
              id="register-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Tu nombre y apellidos"
              value={values.fullName}
              onChange={(event) => handleChange("fullName", event.target.value)}
              onBlur={() => handleBlur("fullName")}
              aria-invalid={Boolean(fieldError("fullName"))}
              aria-describedby={
                fieldError("fullName") ? "register-full-name-error" : undefined
              }
              required
            />
            {fieldError("fullName") && (
              <span
                className="register__error"
                id="register-full-name-error"
                role="alert"
              >
                {fieldError("fullName")}
              </span>
            )}
          </div>

          <div className="register__field">
            <label htmlFor="register-email">Correo electrónico</label>
            <input
              id="register-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="tu@email.com"
              value={values.email}
              onChange={(event) => handleChange("email", event.target.value)}
              onBlur={() => handleBlur("email")}
              aria-invalid={Boolean(fieldError("email"))}
              aria-describedby={
                fieldError("email") ? "register-email-error" : undefined
              }
              required
            />
            {fieldError("email") && (
              <span
                className="register__error"
                id="register-email-error"
                role="alert"
              >
                {fieldError("email")}
              </span>
            )}
          </div>

          <div className="register__field">
            <label htmlFor="register-password">Contraseña</label>
            <div className="register__password-input">
              <input
                id="register-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Crea una contraseña"
                value={values.password}
                onChange={(event) => handleChange("password", event.target.value)}
                onBlur={() => handleBlur("password")}
                aria-invalid={Boolean(fieldError("password"))}
                aria-describedby={[
                  "register-password-hint",
                  fieldError("password") ? "register-password-error" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                required
              />
              <button
                className="register__visibility-button"
                type="button"
                aria-label={
                  showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
                aria-pressed={showPassword}
                onClick={() => setShowPassword((isVisible) => !isVisible)}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
            <span className="register__hint" id="register-password-hint">
              Mínimo 8 caracteres, con mayúscula, minúscula y número.
            </span>
            {fieldError("password") && (
              <span
                className="register__error"
                id="register-password-error"
                role="alert"
              >
                {fieldError("password")}
              </span>
            )}
          </div>

          <div className="register__field">
            <label htmlFor="register-confirm-password">
              Confirmar contraseña
            </label>
            <div className="register__password-input">
              <input
                id="register-confirm-password"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Repite tu contraseña"
                value={values.confirmPassword}
                onChange={(event) =>
                  handleChange("confirmPassword", event.target.value)
                }
                onBlur={() => handleBlur("confirmPassword")}
                aria-invalid={Boolean(fieldError("confirmPassword"))}
                aria-describedby={
                  fieldError("confirmPassword")
                    ? "register-confirm-password-error"
                    : undefined
                }
                required
              />
              <button
                className="register__visibility-button"
                type="button"
                aria-label={
                  showConfirmPassword
                    ? "Ocultar confirmación de contraseña"
                    : "Mostrar confirmación de contraseña"
                }
                aria-pressed={showConfirmPassword}
                onClick={() => setShowConfirmPassword((isVisible) => !isVisible)}
              >
                {showConfirmPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
            {fieldError("confirmPassword") && (
              <span
                className="register__error"
                id="register-confirm-password-error"
                role="alert"
              >
                {fieldError("confirmPassword")}
              </span>
            )}
          </div>

          <div className="register__terms">
            <input
              id="register-terms"
              name="acceptedTerms"
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => {
                setAcceptedTerms(event.target.checked);
                setSubmissionMessage("");
              }}
              aria-invalid={!acceptedTerms}
              aria-describedby={!acceptedTerms ? "register-terms-error" : undefined}
              required
            />
            <label htmlFor="register-terms">
              He leído y acepto los <Link to="/terms">Términos y Condiciones</Link>{" "}
              y la <Link to="/privacy">Política de Privacidad</Link>.
            </label>
          </div>
          {!acceptedTerms && (
            <span
              className="register__error register__terms-error"
              id="register-terms-error"
            >
              Debes aceptar los términos y la política de privacidad.
            </span>
          )}

          <Button
            className="register__submit"
            fullWidth
            size="lg"
            type="submit"
            disabled={isFormInvalid || isSubmitting}
          >
            {isSubmitting ? (
              <>
                <LoaderCircle
                  className="register__spinner"
                  size={19}
                  aria-hidden="true"
                />
                Validando...
              </>
            ) : (
              "Crear cuenta"
            )}
          </Button>

          <p className="register__status" role="status" aria-live="polite">
            {submissionMessage}
          </p>
        </form>

        <p className="register__login">
          ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </section>
    </main>
  );
}

export default Register;
