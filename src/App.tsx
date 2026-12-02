import "./App.css";
import { Navbar, Footer, LandingPageSkeleton } from "@/components";

import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

// Landing Page
const LandingPage = lazy(() => import("./pages/Landing/LandingPage"));

function App() {
  return (
    <>
      <Navbar />
      <main>
        {/* Routes */}
        <Routes>
          {/* Landing Page */}
          <Route
            path="/"
            element={
              <Suspense fallback={<LandingPageSkeleton />}>
                <LandingPage />
              </Suspense>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
