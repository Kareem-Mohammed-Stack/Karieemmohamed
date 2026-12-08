import { frontendProjects } from "../../data/frontendProjects";
import ProjectShowcase from "./ProjectShowcase";

export default function FrontendProjects() {
  return (
    <ProjectShowcase
      id="frontend"
      index="03"
      label="Front-end work"
      title="Apps built with React"
      intro="Next.js, React and plain-JavaScript apps that talk to real APIs and databases: a coupon sign-up page backed by Postgres, an e-commerce SPA with auth and a cart, and a recipe explorer."
      projects={frontendProjects}
      viewAllTo="/frontend-projects"
      viewAllLabel="All front-end projects"
      className="bg-band"
    />
  );
}
