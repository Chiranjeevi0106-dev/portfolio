import Image from "next/image";
import { FiCode, FiFileText, FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";
import { profile } from "@/data/profile";

const contacts = [
  { label: "GitHub", href: profile.github, icon: FiGithub },
  { label: "LinkedIn", href: profile.linkedin, icon: FiLinkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: FiMail },
  { label: "Phone", href: profile.phone && `tel:${profile.phone.replace(/\s/g, "")}`, icon: FiPhone },
  { label: "Resume", href: profile.resume, icon: FiFileText },
].filter(({ href }) => href);

export default function ProfileCard() {
  return (
    <aside className="card" aria-label="About me">
      <svg className="card-arc" viewBox="0 0 200 90" aria-hidden><path d="M3 0C16 48 52 80 96 80S178 46 190 0" /></svg>
      <Image className="card-photo" src={profile.photo} alt={`Portrait of ${profile.name}`} width={960} height={1136} sizes="(max-width: 56rem) 90vw, 15rem" preload />
      <p className="card-name">{profile.name}</p>
      <div className="card-trail" aria-hidden>
        <svg viewBox="0 0 130 70"><path d="M0 66C46 68 82 48 104 16" /></svg>
        <span><FiCode /></span>
      </div>
      <p className="card-line">{profile.cardLine}</p>
      <ul className="card-links">
        {contacts.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <a href={href} aria-label={label} title={label} {...(/^http|pdf$/.test(href) && { target: "_blank", rel: "noopener" })}><Icon aria-hidden /></a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
