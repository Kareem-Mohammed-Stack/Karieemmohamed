import { usePageMeta } from "../hooks/usePageMeta";
import Hero from "../components/home/Hero";
import LiveStores from "../components/home/LiveStores";
import ShopifyProjects from "../components/projects/ShopifyProjects";
import FrontendProjects from "../components/projects/FrontendProjects";
import Skills from "../components/home/Skills";
import Services from "../components/home/Services";
import About from "../components/home/About";
import Contact from "../components/home/Contact";

export default function HomePage() {
  usePageMeta(
    null,
    "Kareem Mohamed builds Shopify themes and storefronts with Liquid, Online Store 2.0 and the Admin API, and front-end interfaces with React and TypeScript.",
  );

  return (
    <>
      <Hero />
      <LiveStores />
      <ShopifyProjects />
      <div className="border-t border-line" />
      <FrontendProjects />
      <Skills />
      <Services />
      <About />
      <Contact />
    </>
  );
}
