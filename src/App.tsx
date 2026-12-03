import "./App.css";
import { LandingPageSkeleton, ScrollToTop } from "@/components";
import { PublicLayout } from "./layouts/PublicLayout";

import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

// Landing Page
const LandingPage = lazy(() => import("./pages/Landing/LandingPage"));

// Legal
const Privacy = lazy(() => import("./pages/Privacy/PrivacyPage"));
const Terms = lazy(() => import("./pages/Terms/TemsPage"));
const Contact = lazy(() => import("./pages/Contact/ContactPage"));

// Login
const Login = lazy(() => import("./pages/Login/Login"));

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* LandingPage */}
        <Route element={<PublicLayout />}>
          <Route
            path="/"
            element={
              <Suspense fallback={<LandingPageSkeleton />}>
                <LandingPage />
              </Suspense>
            }
          />
          <Route
            path="/login"
            element={
              <Suspense
                fallback={
                  <div className="load__login">
                    Cargando inicio de sesión...
                  </div>
                }
              >
                <Login />
              </Suspense>
            }
          />
          {/* Legal */}
          <Route
            path="/privacy"
            element={
              <Suspense
                fallback={
                  <div className="load__privacy">
                    Cargando política de privacidad...
                  </div>
                }
              >
                <Privacy />
              </Suspense>
            }
          />
          <Route
            path="/terms"
            element={
              <Suspense
                fallback={
                  <div className="load__terms">
                    Cargando términos y condiciones...
                  </div>
                }
              >
                <Terms />
              </Suspense>
            }
          />
          <Route
            path="/contact"
            element={
              <Suspense
                fallback={
                  <div className="load__contact">
                    Cargando página de contacto...
                  </div>
                }
              >
                <Contact />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;
