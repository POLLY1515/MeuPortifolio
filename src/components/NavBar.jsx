import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { profile } from "../data/profile";

const links = [
  ["Início", "inicio"],
  ["Projetos", "projetos"],
  ["Sobre", "sobre"],
  ["Contato", "contato"],
];

export default function Navbar({ dark, setDark }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  function goTo(id) {
    setOpen(false);
    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      // volta para a home e rola até a seção
      navigate("/", { state: { scrollTo: id } });
    }
  }

  const linkClass = "hover:text-amber-600 dark:hover:text-amber-300";

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <button
          onClick={() => goTo("inicio")}
          className="font-bold text-amber-700 dark:text-amber-300"
        >
          &lt;{profile.name.split(" ")[0]}/&gt;
        </button>

        <div className="flex items-center gap-3">
          {/* Menu desktop */}
          <ul className="hidden items-center gap-5 text-sm md:flex">
            {links.map(([label, id]) => (
              <li key={id}>
                <button onClick={() => goTo(id)} className={linkClass}>{label}</button>
              </li>
            ))}
          </ul>

          {/* Tema */}
          <button
            onClick={() => setDark(!dark)}
            aria-label="Alternar tema claro/escuro"
            className="rounded-lg border border-slate-300 px-2 py-1 dark:border-slate-600"
          >
            {dark ? "☀️" : "🌙"}
          </button>

          {/* Hambúrguer (celular) */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Abrir menu"
            aria-expanded={open}
            className="rounded-lg border border-slate-300 px-2 py-1 md:hidden dark:border-slate-600"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      {open && (
        <ul className="border-t border-slate-200 px-4 py-2 text-sm md:hidden dark:border-slate-700">
          {links.map(([label, id]) => (
            <li key={id}>
              <button onClick={() => goTo(id)} className={`w-full py-2 text-left ${linkClass}`}>
                {label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}