import { profile, socialLinks } from "../../data/profile";
import SocialIcon from "../SocialIcon";

export default function Contact() {
  const others = socialLinks.filter((s) => s.icon !== "email");

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-ink py-20 text-white md:py-28">
      <div className="container-x">
        <h2 id="contact-title" className="max-w-3xl text-4xl font-bold md:text-6xl">
          Have a Shopify store that needs work?
        </h2>
        <p className="mt-5 max-w-xl text-lg text-white/70">
          Tell me what the store sells and what you want changed. Email is best for details; WhatsApp is fine for a
          quick question.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-block font-display text-[clamp(1.35rem,4.2vw,2.75rem)] font-semibold text-white underline decoration-accent/50 decoration-2 underline-offset-[0.2em] hover:decoration-accent sm:break-normal"
        >
          {/* Allow a line break before the @ on narrow screens, never mid-word. */}
          {profile.email.split("@")[0]}
          <wbr />@{profile.email.split("@")[1]}
        </a>

        <ul className="mt-10 flex flex-wrap gap-3">
          {others.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <SocialIcon icon={s.icon} />
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              View CV
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
