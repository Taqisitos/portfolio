import Image from "next/image";
import WorkSection from "./components/work-section";

export default function Home() {
  return (
    <main>
      <nav className="nav shell nav-right" aria-label="Primary navigation">
        <div className="nav-links"><a href="#work">Work</a><a href="#about">About</a><a href="mailto:taqi.hossain@gmail.com">Contact</a></div>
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
      <section className="manifesto" id="about"><div className="shell manifesto-inner"><p className="eyebrow">A little about me</p><p className="manifesto-text">I&apos;m drawn to the space where <em>technology</em> and <em>feeling</em> meet — where an interaction can feel cinematic, and a frame can invite you in.</p><a href="mailto:taqi.hossain@gmail.com" className="underlined-link">Let&apos;s make something together <span>↗</span></a></div></section>
      <footer className="footer shell"><p>© {new Date().getFullYear()} Taqi Hossain</p><div><a href="https://www.instagram.com/taqisitos/" className="underlined-link">Instagram</a><a href="https://www.linkedin.com/in/taqi-hossain/" className="underlined-link">LinkedIn</a><a href="https://github.com/Taqisitos" className="underlined-link">GitHub</a></div><a href="https://github.com/Taqisitos" className="back-to-top">Back to top ↑</a></footer>
    </main>
  );
}
