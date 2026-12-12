import useTypewriter from "../hooks/useTypewriter";
import { profile } from "../data/profile";

export default function Hero() {
  const { text, visible } = useTypewriter(profile.techs);

  return (
    <section id="inicio" className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-extrabold sm:text-5xl">
        Olá, eu sou{" "}
        <span className="text-amber-600 dark:text-amber-300">{profile.name}</span>
      </h1>
      <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">{profile.role}</p>
      <p
        className={`mt-6 h-8 font-mono text-xl transition-opacity duration-700 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        &gt; {text}
        <span className="animate-pulse">▌</span>
      </p>
    </section>
  );
}