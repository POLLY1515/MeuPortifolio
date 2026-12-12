import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import ProjectWindow from "../components/ProjectWindow";
import Section from "../components/Section";
import { groups } from "../data/projects";
import { profile } from "../data/profile";

export default function Home() {
  const location = useLocation();

  // Quando vem de outra página pedindo para rolar até uma seção
  useEffect(() => {
    const id = location.state?.scrollTo;
    if (id) {
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 80);
    }
  }, [location]);

  const linkClass = "font-medium text-amber-700 hover:underline dark:text-amber-300";

  return (
    <>
      <Hero />

      <section id="projetos" className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="mb-8 text-2xl font-bold">Projetos</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {groups.map((g) => <ProjectWindow key={g.id} group={g} />)}
        </div>
      </section>

      <Section id="sobre" title="Sobre">
        <p className="whitespace-pre-line text-slate-600 dark:text-slate-300">{profile.about}</p>
      </Section>

      <Section id="contato" title="Contato">
        <ul className="space-y-1 text-slate-600 dark:text-slate-300">
          <li>GitHub: <a className={linkClass} href={profile.github} target="_blank" rel="noopener noreferrer">{profile.github}</a></li>
          <li>LinkedIn: <a className={linkClass} href={profile.linkedin} target="_blank" rel="noopener noreferrer">{profile.linkedin}</a></li>
          <li>E-mail: <a className={linkClass} href={`mailto:${profile.email}`}>{profile.email}</a></li>
        </ul>
      </Section>
    </>
  );
}