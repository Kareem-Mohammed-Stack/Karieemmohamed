import { Link } from "react-router-dom";
import { navItems } from "../../data/navigation";
import { profile, socialLinks } from "../../data/profile";
import SocialIcon from "../SocialIcon";

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink text-white">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2 font-display text-xl font-bold">
            <span aria-hidden className="size-2.5 rounded-full bg-white" />
            {profile.name}
          </p>
          <p className="mt-2 max-w-xs text-white/60">{profile.role}. Liquid themes, Admin API work and React interfaces.</p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-semibold text-white/90">Pages</p>
          <ul className="mt-3 space-y-2 text-white/60">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-white transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold text-white/90">Elsewhere</p>
          <ul className="mt-3 space-y-2 text-white/60">
            {socialLinks.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...(s.icon !== "email" && { target: "_blank", rel: "noopener noreferrer" })}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <SocialIcon icon={s.icon} size={16} />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-x border-t border-white/10 py-6 text-sm text-white/60">
        © {new Date().getFullYear()} {profile.name}
      </div>
    </footer>
  );
}
