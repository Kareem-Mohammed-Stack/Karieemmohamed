import { Link } from "react-router-dom";
import { navItems } from "../../data/navigation";
import { profile, socialLinks } from "../../data/profile";
import SocialIcon from "../SocialIcon";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-bold">{profile.name}</p>
          <p className="mt-2 max-w-xs text-slate">{profile.role}. Liquid themes, Admin API work and React interfaces.</p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm font-semibold">Pages</p>
          <ul className="mt-3 space-y-2 text-slate">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-semibold">Elsewhere</p>
          <ul className="mt-3 space-y-2 text-slate">
            {socialLinks.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  {...(s.icon !== "email" && { target: "_blank", rel: "noopener noreferrer" })}
                  className="inline-flex items-center gap-2 hover:text-ink"
                >
                  <SocialIcon icon={s.icon} size={16} />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-x border-t border-line py-6 text-sm text-slate">
        © {new Date().getFullYear()} {profile.name}
      </div>
    </footer>
  );
}
