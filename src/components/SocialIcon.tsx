import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { Mail } from "lucide-react";
import type { SocialLink } from "../types";

export default function SocialIcon({ icon, size = 18 }: { icon: SocialLink["icon"]; size?: number }) {
  switch (icon) {
    case "github":
      return <FaGithub size={size} aria-hidden />;
    case "linkedin":
      return <FaLinkedin size={size} aria-hidden />;
    case "whatsapp":
      return <FaWhatsapp size={size} aria-hidden />;
    case "email":
      return <Mail size={size} aria-hidden />;
  }
}
