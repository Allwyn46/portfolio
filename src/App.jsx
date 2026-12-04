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
        <Route path="/es" element={<HomePage />} />

        <Route
          path="/crm-platform"
          element={<ProjectPage uid="crm-platform" />}
        />
        <Route
          path="/en/crm-platform"
          element={<ProjectPage uid="crm-platform" />}
        />
        <Route
          path="/es/crm-platform"
          element={<ProjectPage uid="crm-platform" />}
        />

        <Route
          path="/shopify-storefront"
          element={<ProjectPage uid="shopify-storefront" />}
        />
        <Route
          path="/en/shopify-storefront"
          element={<ProjectPage uid="shopify-storefront" />}
        />
        <Route
          path="/es/shopify-storefront"
          element={<ProjectPage uid="shopify-storefront" />}
        />

        <Route
          path="/ecommerce-engine"
          element={<ProjectPage uid="ecommerce-engine" />}
        />
        <Route
          path="/en/ecommerce-engine"
          element={<ProjectPage uid="ecommerce-engine" />}
        />
        <Route
          path="/es/ecommerce-engine"
          element={<ProjectPage uid="ecommerce-engine" />}
        />

        <Route
          path="/shopify-app-suite"
          element={<ProjectPage uid="shopify-app-suite" />}
        />
        <Route
          path="/en/shopify-app-suite"
          element={<ProjectPage uid="shopify-app-suite" />}
        />
        <Route
          path="/es/shopify-app-suite"
          element={<ProjectPage uid="shopify-app-suite" />}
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
