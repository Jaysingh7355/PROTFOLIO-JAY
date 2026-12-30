const skills = [
  { title: "Backend & APIs", items: ["Java", "Spring Boot", "Spring MVC", "REST APIs", "GraphQL", "Reactive Programming"] },
  { title: "Frontend", items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML & CSS", "Material UI"] },
  { title: "Data & tools", items: ["PostgreSQL", "MongoDB", "Redis", "AWS S3", "Git & GitHub", "Jira"] },
];

const projects = [
  {
    number: "01",
    name: "QKart",
    type: "Full stack · E-commerce",
    description: "A full stack shopping platform with a React storefront and a Java, Spring Boot API for products, users, and order processing.",
    stack: ["React", "Java", "Spring Boot", "PostgreSQL", "Redis"],
    href: "#contact",
    linkLabel: "Ask me about it",
  },
  {
    number: "02",
    name: "GRC Website & Admin Panel",
    type: "Business website · Admin",
    description: "A business website and admin panel for managing products and customer inquiries, with image and file storage in AWS S3.",
    stack: ["Next.js", "Java", "Spring Boot", "MongoDB", "AWS S3"],
    href: "https://www.grcvaranasi.com",
    linkLabel: "Visit live site",
  },
  {
    number: "03",
    name: "Sri Shuddhi",
    type: "Website",
    description: "A live GitHub-hosted website built with Next.js, Firebase, and a JavaScript backend, with Razorpay integration.",
    stack: ["Next.js", "Firebase", "JavaScript", "Razorpay"],
    href: "https://www.srishuddhi.co.in/",
    linkLabel: "Visit live site",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> HYDERABAD, INDIA <span className="eyebrow-divider">/</span> OPEN TO OPPORTUNITIES</p>
          <h1>Full-stack Java<br /><span>developer.</span></h1>
          <p className="hero-summary">I&apos;m Jay Singh. I build dependable backend services and full-stack products with Java, Spring Boot, and modern web technologies.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#projects">Explore my work <span aria-hidden="true">↘</span></a>
            <a className="text-link" href="mailto:jaysingh7355@gmail.com">Let&apos;s talk <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-meta"><span>2+ YEARS EXPERIENCE</span><span>JAVA · SPRING BOOT · REACT</span></div>
        </div>
        <div className="hero-art" aria-label="Java full stack development illustration" role="img">
          <div className="art-grid" />
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="code-card"><span className="code-window"><i /><i /><i /></span><span className="code-line muted">{"// building reliable systems"}</span><span className="code-line"><b>public class</b> Developer &#123;</span><span className="code-line indent">String stack = <em>&quot;Java&quot;</em>;</span><span className="code-line indent">String framework = <em>&quot;Spring Boot&quot;</em>;</span><span className="code-line">&#125;</span><span className="code-cursor" /></div>
          <span className="art-label">J.S / 2026</span><span className="art-cross cross-a">+</span><span className="art-cross cross-b">+</span>
        </div>
        <a href="#about" className="scroll-cue"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="about section-wrap section-block" id="about">
        <div className="section-kicker"><span>01</span> / ABOUT</div>
        <div className="about-content"><h2>Thoughtful interfaces.<br /><span>Reliable backend.</span></h2><div className="about-copy"><p>I&apos;m a full stack developer with 2+ years of experience building and maintaining web applications. My work spans React and Next.js interfaces, Java and Spring Boot services, and the APIs that connect them.</p><p>I&apos;ve worked on billing and payment integrations, GraphQL workflows, and product experiences where clarity and reliability matter. I enjoy collaborating closely with a team and carrying a feature from its first screen through to the backend.</p><div className="about-note"><span className="note-mark">✳</span><span>Currently based in Hyderabad, India.<br />Available for new opportunities.</span></div></div></div>
      </section>

      <section className="experience section-wrap section-block" id="experience">
        <div className="section-kicker"><span>02</span> / EXPERIENCE</div>
        <div className="experience-list">
          <article className="experience-item"><div className="experience-date">DEC 2025 — DEC 2026<br /><span>HYDERABAD, INDIA</span></div><div className="experience-role"><h3>Frontend Developer <span className="at">at</span> Plevenn</h3><p>Built and maintained production applications with React, Next.js, and JavaScript. Developed Java and Spring Boot REST APIs, connected frontend experiences to backend services, and integrated billing, payments, and GraphQL workflows.</p><div className="tag-row"><span>React</span><span>Next.js</span><span>Java</span><span>Spring Boot</span><span>GraphQL</span></div></div></article>
          <article className="experience-item"><div className="experience-date">SEP 2023 — JUL 2024<br /><span>NEW DELHI, INDIA</span></div><div className="experience-role"><h3>Software Engineer <span className="at">at</span> IOPSHub</h3><p>Contributed to web application features, frontend functionality, integrations, and issue resolution. Collaborated with teammates to implement requirements and maintain application quality.</p><div className="tag-row"><span>Web applications</span><span>Integrations</span><span>Team collaboration</span></div></div></article>
        </div>
      </section>

      <section className="work section-block" id="projects"><div className="section-wrap"><div className="section-kicker"><span>03</span> / SELECTED WORK</div><div className="work-heading"><h2>Projects with<br /><span>purpose.</span></h2><p>A few builds that bring together frontend craft and backend problem solving.</p></div><div className="project-grid">{projects.map((project) => <article className="project-card" key={project.number}><div className="project-top"><span>{project.number} / PROJECT</span><span className="project-arrow">↗</span></div><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p><div className="tag-row">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><a className="project-link" href={project.href} target={project.href.startsWith("http") ? "_blank" : undefined} rel={project.href.startsWith("http") ? "noreferrer" : undefined}>{project.linkLabel} <span>↗</span></a></article>)}</div></div></section>

      <section className="skills section-wrap section-block" id="skills"><div className="section-kicker"><span>04</span> / TOOLKIT</div><div className="skills-heading"><h2>Tools I use to<br /><span>make it work.</span></h2><p>A practical toolkit for shipping across the stack.</p></div><div className="skills-grid">{skills.map((group, index) => <article className="skill-group" key={group.title}><span className="skill-index">0{index + 1}</span><h3>{group.title}</h3><div className="skill-items">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div></section>

      <section className="contact" id="contact"><div className="section-wrap contact-inner"><div className="section-kicker"><span>05</span> / CONTACT</div><p className="contact-prelude">HAVE A ROLE OR PROJECT IN MIND?</p><h2>Let&apos;s make<br /><span>something matter.</span></h2><div className="contact-bottom"><a className="button button-light" href="mailto:jaysingh7355@gmail.com">Get in touch <span aria-hidden="true">↗</span></a><div className="contact-details"><a href="mailto:jaysingh7355@gmail.com">jaysingh7355@gmail.com</a><a href="/Jay-Singh-Resume.pdf" download>Download resume ↓</a><a href="https://www.linkedin.com/in/iamjay-singh" target="_blank" rel="noreferrer">LinkedIn ↗</a><span>Hyderabad, India</span></div></div></div></section>
      <footer className="footer section-wrap"><a href="#home">JAY SINGH<span>®</span></a><span>FULL STACK JAVA DEVELOPER</span><a href="#home">BACK TO TOP ↑</a><span>© 2026</span></footer>
    </main>
  );
}
