import { ArrowUpRight, Mail } from "lucide-react";
import { profile, socialLinks } from "../../data/profile";
import SocialIcon from "../SocialIcon";
import SectionHeading from "../ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "../ui/motion";

export default function Contact() {
  const others = socialLinks.filter((s) => s.icon !== "email");
  const [user, domain] = profile.email.split("@");

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-ink py-20 text-white md:py-32">

      <div className="container-x relative">
        <SectionHeading
          id="contact-title"
          index="07"
          label="Contact"
          title="Have a Shopify store that needs work?"
          intro="Tell me what the store sells and what you want changed. Email is best for details; WhatsApp is fine for a quick question."
          dark
          className="max-w-4xl"
        />

        <Reveal delay={0.15} className="mt-12">
          <a
            href={`mailto:${profile.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group skin-card skin-glass inline-flex max-w-full items-center gap-4 p-3 pr-6 md:gap-6"
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white text-black transition-transform duration-500 md:size-16">
              <Mail size={26} aria-hidden />
            </span>
            <span className="relative min-w-0 font-display text-[clamp(1.1rem,3.6vw,2.5rem)] font-bold tracking-tight">
              {/* Allow a line break before the @ on narrow screens, never mid-word. */}
              {user}
              <wbr />@{domain}
              <span
                aria-hidden
                className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100"
              />
            </span>
            <ArrowUpRight
              aria-hidden
              className="hidden size-7 shrink-0 transition-transform duration-300 group-hover:rotate-45 sm:block"
            />
          </a>
        </Reveal>

        <Stagger as="ul" className="mt-10 flex flex-wrap gap-3" delay={0.2}>
          {others.map((s) => (
            <StaggerItem as="li" key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
                  <SocialIcon icon={s.icon} />
                  {s.label}
                </a>
            </StaggerItem>
          ))}
          <StaggerItem as="li">
            <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                View CV
                <ArrowUpRight size={16} aria-hidden />
              </a>
          </StaggerItem>
        </Stagger>

      </div>
    </section>
  );
}
