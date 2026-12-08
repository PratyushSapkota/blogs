const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "https://github.com/pratyushsapkota",
    icon: "/github.svg",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/pratyush-sapkota-bb152841b/",
    icon: "/linkedin.svg",
  },
  {
    name: "Email",
    href: "mailto:pratyushsapkota@gmail.com",
    icon: "/mail.svg",
  },
  { name: "X", href: "https://x.com/Praatyuushhh", icon: "/x.svg" },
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
