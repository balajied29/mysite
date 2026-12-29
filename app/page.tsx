import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import type { ReactNode } from "react";
import AnimatedPage from "@/components/AnimatedPage";
import BrandIcon from "@/components/BrandIcon";
import CopyEmail from "@/components/CopyEmail";
import LocalTime from "@/components/LocalTime";
import { intro, media, playlist, socials, stack, work } from "@/content/home";
import { posts } from "@/content/posts";
import { siteConfig } from "@/lib/config";

const ext = { target: "_blank", rel: "noopener noreferrer" };

function Section({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section id={id} className="row" aria-labelledby={`${id}-label`}>
      <h2 id={`${id}-label`} className="row-label">{label}</h2>
      <div className="row-body">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <AnimatedPage>
      <div className="page">
        <header className="hero">
          <LocalTime />
          <span className="avatar"><Image src="/avatar.jpg" alt="Balajied Sungoh" width={80} height={80} loading="eager" /></span>
          <h1>{siteConfig.name}</h1>
          <p className="intro">{intro[0]} <br />{intro[1]}</p>
          <ul className="socials">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} aria-label={s.label} {...ext}><BrandIcon name={s.icon} size={17} /></a>
              </li>
            ))}
          </ul>
          <div className="actions">
            <a className="btn btn-fill" href={`mailto:${siteConfig.email}`}>
              Contact me <Mail size={15} aria-hidden />
            </a>
            <CopyEmail email={siteConfig.email} />
          </div>
          <p className="place">Shillong <span aria-hidden>·</span> 25.5788° N, 91.8933° E</p>
        </header>

        <Section id="about" label="About">
          <div className="prose">
            <p>
              I&apos;m a founder and creative from Shillong, Meghalaya. I work across technology,
              design and live events.
            </p>
            <p>
              Most of my time goes into <a href="https://onlybees.in/" {...ext}>OnlyBees</a>. We build
              software for government and businesses, including{" "}
              <a href="https://primedspp.com/" {...ext}>PRIME DSPP</a>, where people in Meghalaya
              book verified local professionals.
            </p>
            <p>
              I also do creative direction for <a href="https://www.instagram.com/cltr.events/" {...ext}>CLTR</a>,
              music videos and stages.
            </p>
            <p>
              On the side, I run experiments, like <Link href="/blog/teer-project">trying to forecast Shillong Teer</Link>.
            </p>
          </div>
        </Section>

        <Section id="media" label="Media">
          <ul className="media">
            {media.map((m, i) => (
              <li key={m.id}>
                <a href={`https://www.youtube.com/watch?v=${m.id}`} {...ext}>
                  <span className="still">
                    <Image src={`/stills/${m.id}.jpg`} alt="" width={800} height={450} sizes="180px" loading={i === 0 ? "eager" : "lazy"} />
                  </span>
                  <span>
                    <strong>{m.title}</strong>
                    <span className="sub">{m.by}</span>
                    <span className="mono">{m.views}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a className="more" href={playlist} {...ext}>See all videos</a>
        </Section>

        <Section id="work" label="Work">
          <ul className="list">
            {work.map((w) => (
              <li key={w.name}>
                <a href={w.href} {...ext}>
                  <strong>{w.name} <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden /></strong>
                  <span className="sub">{w.copy}</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="writing" label="Writing">
          <ul className="list">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`}>
                  <strong>{p.title}</strong>
                  <span className="mono">{p.date}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="stack" label="Stack">
          <ul className="stack">
            {stack.map((t) => (
              <li key={t.name}><BrandIcon name={t.icon} size={16} />{t.name}</li>
            ))}
          </ul>
        </Section>
      </div>
    </AnimatedPage>
  );
}
