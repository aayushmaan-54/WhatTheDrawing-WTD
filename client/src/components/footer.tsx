import Icons from "../assets/icons";

export const Footer = () => {
  const socials = [
    {
      icon: Icons.Github,
      link: "https://github.com/aayushmaan-54",
      label: "GitHub",
    },
    {
      icon: Icons.Linkedin,
      link: "https://www.linkedin.com/in/aayushmaan54",
      label: "LinkedIn",
    },
    {
      icon: Icons.Globe,
      link: "https://www.aayushmaansoni.com",
      label: "Portfolio",
    },
    { icon: Icons.X_Twitter, link: "https://x.com/aayushmaan5oni", label: "X" },
    {
      icon: Icons.Email,
      link: "mailto:aayushmaansoni.dev@gmail.com",
      label: "Email",
    },
  ];

  return (
    <footer className="w-full flex flex-col items-center pb-4 mt-auto">
      <hr className="doodle-hr w-[90vw] sm:w-[80vw] my-3" />

      <div className="flex items-center gap-4">
        {socials.map(({ icon: Icon, link, label }) => (
          <a
            key={label}
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="text-ink hover:fill-accent transition-colors"
          >
            <Icon className="size-8" />
          </a>
        ))}
      </div>

      <p className="text-ink-light text-sm mt-2">
        Made with 🎨 &amp; ❤️ by <span className="font-semibold text-ink">Aayushmaan Soni</span>
      </p>
    </footer >
  );
};
