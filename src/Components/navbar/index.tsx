const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="nav-inner" aria-label="Main navigation">
        <a className="nav-brand" href="#home">JAY SINGH<span>®</span></a>
        <div className="nav-links">{links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</div>
        <a className="nav-contact" href="#contact">LET&apos;S TALK <span>↗</span></a>
      </nav>
    </header>
  );
}
