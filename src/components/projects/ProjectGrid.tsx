import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "../../types";
import { ease } from "../ui/tokens";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects, eagerCount = 0 }: { projects: Project[]; eagerCount?: number }) {
  return (
    <motion.ul layout className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {projects.map((p, i) => (
          <motion.li
            key={p.id}
            layout
            className="[perspective:1200px]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease, delay: (i % 3) * 0.06 }}
          >
            <ProjectCard project={p} index={i} eager={i < eagerCount} />
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}
