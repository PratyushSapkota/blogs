import githubIcon from "../assets/github.svg";
import mailIcon from "../assets/mail.svg";
import xIcon from "../assets/x.svg";
import linkedInIcon from "../assets/linkedin.svg";
const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "https://github.com/pratyushsapkota",
    icon: githubIcon,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/pratyush-sapkota-bb152841b/",
    icon: linkedInIcon,
  },
  {
    name: "Email",
    href: "mailto:pratyushsapkota@gmail.com",
    icon: mailIcon,
  },
  { name: "X", href: "https://x.com/Praatyuushhh", icon: xIcon },
];

export default function SocialLinks() {
  return (
    <ul className="flex shrink-0 items-center gap-5">
      {SOCIAL_LINKS.map(({ name, href, icon }) => {
        const isExternal = !href.startsWith("mailto:");

        return (
          <li key={name}>
            <a
              href={href}
              aria-label={name}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="block transition-opacity hover:opacity-75"
            >
              <img src={icon} alt="" className="h-5 w-5 shrink-0" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
