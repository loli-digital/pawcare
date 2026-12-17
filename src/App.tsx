import "./App.css";
import {
  DashboardSkeleton,
  PetPageSkeleton,
  PetFormSkeleton,
  LandingPageSkeleton,
  ScrollToTop,
} from "@/components";
import { PublicLayout } from "./layouts/PublicLayout";
import { PrivateLayout } from "./layouts/PrivateLayout";

import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

// Landing Page
const LandingPage = lazy(() => import("./pages/public/Landing/LandingPage"));

// Legal
const Privacy = lazy(() => import("./pages/public/Privacy/PrivacyPage"));
const Terms = lazy(() => import("./pages/public/Terms/TemsPage"));
const Contact = lazy(() => import("./pages/public/Contact/ContactPage"));

// Login & Register
const Login = lazy(() => import("./pages/public/Login/Login"));
const Register = lazy(() => import("./pages/public/Register/Register"));

// Dashboard
const Dashboard = lazy(() => import("./pages/app/Dashboard/Dashboard"));
const PetsPage = lazy(() => import("./pages/app/Pets/PetsPage/PetsPage"));
const NewPetPage = lazy(() => import("./pages/app/Pets/NewPetPage/NewPetPage"));
const EditPetPage = lazy(() => import("./pages/app/Pets/EditPetPage/EditPetPage"));

function App() {
  const handleLogout = () => {
    console.log("Cerrar sesión pendiente de implementar");
  };
  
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
          <Route
            path="/register"
            element={
              <Suspense
                fallback={
                  <div className="load__login">Cargando registro...</div>
                }
              >
                <Register />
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

        {/* Dashboard */}
        <Route element={<PrivateLayout onLogout={handleLogout} />}>
          <Route
            path="/dashboard"
            element={
              <Suspense fallback={<DashboardSkeleton />}>
                <Dashboard />
              </Suspense>
            }
          />

          <Route
            path="/pets"
            element={
              <Suspense fallback={<PetPageSkeleton />}>
                <PetsPage />
              </Suspense>
            }
          />

          <Route
            path="/pets/new"
            element={
              <Suspense fallback={<PetFormSkeleton mode="basic" />}>
                <NewPetPage />
              </Suspense>
            }
          />

          <Route
            path="/pets/:petId/edit"
            element={
              <Suspense fallback={<PetFormSkeleton mode="full" />}>
                <EditPetPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;
