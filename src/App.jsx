import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useScrollController } from "./hooks/useLenisScroll";
import { HomePage } from "./pages/HomePage";

const ProjectPage = lazy(() =>
  import("./pages/ProjectPage").then((m) => ({ default: m.ProjectPage })),
);
const NotFoundPage = lazy(() =>
  import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })),
);

function AppRoutes() {
  useScrollController();

  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/en" element={<HomePage />} />

        <Route
          path="/iglesia-de-cristo-obrero"
          element={<ProjectPage uid="iglesia-de-cristo-obrero" />}
        />
        <Route
          path="/en/iglesia-de-cristo-obrero"
          element={<ProjectPage uid="iglesia-de-cristo-obrero" />}
        />

        <Route
          path="/casa-eladio-dieste"
          element={<ProjectPage uid="casa-eladio-dieste" />}
        />
        <Route
          path="/en/casa-eladio-dieste"
          element={<ProjectPage uid="casa-eladio-dieste" />}
        />

        <Route
          path="/iglesia-de-san-pedro"
          element={<ProjectPage uid="iglesia-de-san-pedro" />}
        />
        <Route
          path="/en/iglesia-de-san-pedro"
          element={<ProjectPage uid="iglesia-de-san-pedro" />}
        />

        <Route
          path="/citricola-saltena"
          element={<ProjectPage uid="citricola-saltena" />}
        />
        <Route
          path="/en/citricola-saltena"
          element={<ProjectPage uid="citricola-saltena" />}
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
