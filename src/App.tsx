import { Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import SiteHeader from "./components/layout/SiteHeader";
import SiteFooter from "./components/layout/SiteFooter";
import ScrollManager from "./components/layout/ScrollManager";
import HomePage from "./pages/HomePage";
import ShopifyProjectsPage from "./pages/ShopifyProjectsPage";
import FrontendProjectsPage from "./pages/FrontendProjectsPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shopify-projects" element={<ShopifyProjectsPage />} />
          <Route path="/frontend-projects" element={<FrontendProjectsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </MotionConfig>
  );
}
