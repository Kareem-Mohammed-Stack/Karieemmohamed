import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { profile } from "../../data/profile";
import { shopifyProjects } from "../../data/shopifyProjects";
import { hostOf, isPublicLive, projectImage } from "../../lib/projects";
import BrowserFrame from "../projects/BrowserFrame";

const ease = [0.22, 1, 0.36, 1] as const;

// The three frames fan out from the bottom-left; values are per position.
const stack = [
  { className: "left-0 top-[18%] w-[78%] -rotate-[4deg] z-10", delay: 0.35 },
  { className: "right-0 top-0 w-[72%] rotate-[3deg] z-20", delay: 0.5 },
  { className: "left-[14%] top-[44%] w-[76%] -rotate-[1deg] z-30", delay: 0.65 },
];

export default function Hero() {
  // Hero frames need real screenshots of public stores, in data order.
  const stores = shopifyProjects.filter((p) => isPublicLive(p) && p.image).slice(0, 3);
  const liveCount = shopifyProjects.filter(isPublicLive).length;

  return (
    <section aria-labelledby="hero-title" className="overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <p className="text-lg font-medium text-slate">
            {profile.name}, Shopify &amp; front-end developer
          </p>
          <h1 id="hero-title" className="mt-4 text-[clamp(2.75rem,7vw,5.25rem)] font-extrabold">
            Shopify storefronts, customised line by line.
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg text-slate md:text-xl">
            I customise and extend Shopify themes in Liquid, set up catalogues through the Admin API, and build React interfaces.{" "}
            <span className="text-ink">{liveCount} stores I’ve developed are live right now.</span>
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/shopify-projects" className="btn btn-primary">
              See Shopify projects
            </Link>
            <Link to="/#contact" className="btn btn-ghost">
              Get in touch
            </Link>
            <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              View CV
            </a>
          </div>
        </motion.div>

        <div className="relative mx-auto aspect-[5/4] w-full max-w-[38rem]" aria-hidden>
          {stores.map((p, i) => (
            <motion.div
              key={p.id}
              className={`absolute ${stack[i].className}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: stack[i].delay, ease }}
            >
              <BrowserFrame address={hostOf(p.liveDemoUrl)}>
                <img
                  src={projectImage(p.image)}
                  alt=""
                  width={1000}
                  height={625}
                  fetchPriority={i === 2 ? "high" : "auto"}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </BrowserFrame>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
