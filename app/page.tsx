import Image from "next/image";
import WorkSection from "./components/work-section";

export default function Home() {
  return (
    <main>
      <nav className="nav shell nav-right" aria-label="Primary navigation">
        <div className="nav-links"><a href="#work">Work</a><a href="#contact">Contact</a><a href="mailto:taqi.hossain@gmail.com">Email</a></div>
      </nav>
      <section className="hero shell" id="top">
        <p className="eyebrow">Portfolio — 2026</p>
        <h1>You made it<br />I&apos;m <em>Taqi</em><br /><span>Welcome</span></h1>
        <div className="hero-bottom">
          <p className="intro">Here are some things I&apos;ve been working on.</p>
          <a className="circle-link" href="#work" aria-label="View selected work"><span>Explore<br />work</span><span className="arrow">↓</span></a>
        </div>
        <div className="hero-portrait">
          <Image
            src="/images/ion-headshot.JPG"
            alt="Taqi Hossain headshot"
            fill
            preload
            sizes="(max-width: 760px) 185px, 280px"
          />
        </div>
      </section>
      <WorkSection />
      <section className="manifesto contact-section" id="contact">
        <div className="shell manifesto-inner">
          <p className="eyebrow">Get in contact</p>
          <p className="contact-intro">Have a project, an idea, or just want to say hello? I&apos;d love to hear from you.</p>
          <a href="mailto:taqi.hossain@gmail.com" className="contact-email">taqi.hossain@gmail.com</a>
          <div className="contact-links" aria-label="Social links">
            <a href="https://www.instagram.com/taqisitos/" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" /></svg>Instagram</a>
            <a href="https://www.linkedin.com/in/taqi-hossain/" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 9.5V18M6.5 6.5v.01M10.5 18v-4.8c0-2.3 1.3-3.7 3.3-3.7 2.1 0 3.2 1.4 3.2 3.9V18M10.5 13.2V9.5" /></svg>LinkedIn</a>
            <a href="https://github.com/Taqisitos" target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 0 0-2.7 16.6c.4.1.5-.2.5-.4v-1.6c-2.1.5-2.5-.9-2.5-.9-.3-.9-.8-1.1-.8-1.1-.7-.5 0-.5 0-.5.8 0 1.2.8 1.2.8.7 1.2 1.8.9 2.3.7.1-.5.3-.9.5-1.1-1.7-.2-3.5-.8-3.5-3.8 0-.8.3-1.5.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8a7.7 7.7 0 0 1 4 0c1.5-1 2.2-.8 2.2-.8.5 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.1 0 3-1.8 3.6-3.5 3.8.3.3.5.7.5 1.4v2.1c0 .2.1.5.5.4A8.5 8.5 0 0 0 12 3.5Z" /></svg>GitHub</a>
          </div>
        </div>
      </section>
      <footer className="footer shell"><p>© {new Date().getFullYear()} Taqi Hossain</p><a href="#top" className="back-to-top">Back to top</a></footer>
    </main>
  );
}
