import "./App.css";
import { LandingPageSkeleton } from "@/components";
import { PublicLayout } from "./layouts/PublicLayout";

import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

// Landing Page
const LandingPage = lazy(() => import("./pages/Landing/LandingPage"));

function App() {
  return (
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
      </Route>
    </Routes>
  );
}

export default App;
