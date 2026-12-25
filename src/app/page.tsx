import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiLayers, FiShield } from "react-icons/fi";
import ContactForm from "@/components/contact-form";
import Section from "@/components/section";
import { practice, profile, stats, timeline } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { tools } from "@/data/tools";

export default function Home() {
  return (
    <>
      <div className="hero">
        <h1 className="big">{profile.title[0]} <span>{profile.title[1]}</span></h1>
        <p className="intro">{profile.intro}</p>
        <dl className="stats">
          {stats.map(({ value, label }) => (
            <div key={value}><dt>{label[0]}<br />{label[1]}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <div className="tiles">
          <Link className="tile orange" href="/#projects">
            <svg className="tile-lines" viewBox="0 0 300 240" preserveAspectRatio="none" aria-hidden><path d="M-5 128C70 128 128 118 146 78S176 6 305 10M112 245C160 226 136 190 182 164S250 122 305 112" /></svg>
            <FiLayers aria-hidden />
            <span>React, Next.js, Node.js web apps</span>
            <i><FiArrowRight aria-hidden /></i>
          </Link>
          <Link className="tile lime" href="/projects/phishguard">
            <svg className="tile-lines" viewBox="0 0 366 240" preserveAspectRatio="none" aria-hidden><path d="M-5 60 78 0l32 104L206 0l26 104L292 46l18 140 60-90M-5 172l60-40 44 112" /></svg>
            <FiShield aria-hidden />
            <span>Python, machine learning, security</span>
            <i><FiArrowRight aria-hidden /></i>
          </Link>
        </div>
      </div>

      <Section id="projects" title={["Recent", "Projects"]}>
        {PROJECTS.map(({ id, title, category, colour, shots }) => (
          <Link key={id} className="row project" href={`/projects/${id}`}>
            <span className="thumb" style={{ background: colour }}><Image src={shots[0].src} alt="" width={shots[0].width} height={shots[0].height} sizes="200px" /></span>
            <div><h3>{title}</h3><p>{category}</p></div>
            <FiArrowUpRight className="go" aria-hidden />
          </Link>
        ))}
      </Section>

      <Section id="experience" title={["Work and", "Education"]}>
        {timeline.map(({ place, role, when }) => (
          <div key={place} className="row job"><h3>{place}</h3><p>{role}</p><p>{when}</p></div>
        ))}
      </Section>

      <Section id="tools" title={["Everyday", "Tools"]}>
        <ul className="pairs">
          {tools.map(({ name, kind, icon: Icon, color }) => (
            <li key={name} className="row tool"><i style={{ color }}><Icon aria-hidden /></i><div><h3>{name}</h3><p>{kind}</p></div></li>
          ))}
        </ul>
      </Section>

      <Section id="practice" title={["Algorithm", "Practice"]}>
        <p className="intro">I solve problems from LeetCode and GeeksforGeeks in Java, and keep the solutions on GitHub by topic.</p>
        <ul className="pairs">
          {practice.topics.map(({ name, count, href }) => (
            <li key={name}><a className="row topic" href={href} target="_blank" rel="noopener"><h3>{name}</h3><p>{count} solutions</p><FiArrowUpRight className="go" aria-hidden /></a></li>
          ))}
        </ul>
        <a className="more" href={practice.repo} target="_blank" rel="noopener">See all solutions</a>
      </Section>

      <Section id="contact" title={["Let’s work", "Together"]}><ContactForm /></Section>
    </>
  );
}
