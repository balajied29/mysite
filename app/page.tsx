import Link from "next/link";
import { posts } from "@/content/posts";
import AnimatedPage from "@/components/AnimatedPage";

export default function Home() {
  return (
    <AnimatedPage>
      <div className="container" style={{ paddingTop: "48px", paddingBottom: "96px" }}>
        <div className="cv-grid">

          {/* Name + role */}
          <div className="cv-label">Balajied Sungoh</div>
          <div className="cv-content">
            <p className="cv-item">
              Founder / CSO,{" "}
              <a href="https://onlybees.in/" target="_blank" rel="noopener noreferrer">OnlyBees</a>
            </p>
            <p className="cv-item" style={{ color: "var(--muted)" }}>Shillong, Meghalaya</p>
          </div>

          <div className="cv-sep" />

          {/* Ventures */}
          <div className="cv-label">Ventures</div>
          <div className="cv-content">
            <p className="cv-item"><a href="https://onlybees.in/" target="_blank" rel="noopener noreferrer">OnlyBees</a></p>
            <p className="cv-item"><a href="https://www.lumtravels.in/" target="_blank" rel="noopener noreferrer">Lum Travels</a></p>
            <p className="cv-item"><a href="https://primedspp.com/" target="_blank" rel="noopener noreferrer">PRIME DSPP</a></p>
            <p className="cv-item"><a href="https://littletoken.in/" target="_blank" rel="noopener noreferrer">Little Token</a></p>
          </div>

          <div className="cv-sep" />

          {/* Creative Direction */}
          <div className="cv-label">Creative Direction</div>
          <div className="cv-content">
            <p className="cv-item"><a href="https://www.instagram.com/cltr.events/" target="_blank" rel="noopener noreferrer">CLTR</a></p>
            <p className="cv-item"><a href="https://www.instagram.com/p/DQePpY5k0Wv/" target="_blank" rel="noopener noreferrer">Cherry Blossom Dome Stage 2025</a></p>
            <p className="cv-item"><a href="https://youtube.com/playlist?list=PLU57vdzzIkqMkXuXE1iUGoUFqkX5cIqzm" target="_blank" rel="noopener noreferrer">Visual Creative Direction</a></p>
          </div>

          <div className="cv-sep" />

          {/* Experiments */}
          <div className="cv-label">Experiments</div>
          <div className="cv-content">
            {posts.map((post) => (
              <p key={post.slug} className="cv-item">
                <Link href={`/blog/${post.slug}`}>Teer Quant</Link>
              </p>
            ))}
          </div>

          <div className="cv-sep" />

          {/* Contact */}
          <div className="cv-label">Contact</div>
          <div className="cv-content">
            <p className="cv-item"><a href="mailto:business@onlybees.in">business@onlybees.in</a></p>
            <p className="cv-item"><a href="https://github.com/balajied29" target="_blank" rel="noopener noreferrer">GitHub</a></p>
            <p className="cv-item"><a href="https://x.com/itsbalajied" target="_blank" rel="noopener noreferrer">X</a></p>
            <p className="cv-item"><a href="https://www.linkedin.com/in/balajied/" target="_blank" rel="noopener noreferrer">LinkedIn</a></p>
          </div>

        </div>
      </div>
    </AnimatedPage>
  );
}
