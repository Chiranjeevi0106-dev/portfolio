import Link from "next/link";
import { FiBriefcase, FiCode, FiFolder, FiHome, FiMail, FiTool } from "react-icons/fi";

const links = [
  { href: "/#top", label: "Home", icon: FiHome },
  { href: "/#projects", label: "Projects", icon: FiFolder },
  { href: "/#experience", label: "Experience", icon: FiBriefcase },
  { href: "/#tools", label: "Tools", icon: FiTool },
  { href: "/#practice", label: "Practice", icon: FiCode },
  { href: "/#contact", label: "Contact", icon: FiMail },
];

export default function Nav() {
  return (
    <nav className="nav" aria-label="Main">
      {links.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href}>
          <Icon aria-hidden />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
