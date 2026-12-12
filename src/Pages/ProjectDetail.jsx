import { Link, useParams } from "react-router-dom";
import { allProjects } from "../data/projects";

const imgUrl = (file) => `${import.meta.env.BASE_URL}images/${file}`;

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = allProjects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Projeto não encontrado</h1>
        <Link to="/" className="mt-4 inline-block text-amber-700 hover:underline dark:text-amber-300">
          ← Voltar ao início
        </Link>
      </div>
    );
  }

  const btn = "rounded-lg px-4 py-2 text-sm font-medium transition";

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link
        to="/"
        state={{ scrollTo: "projetos" }}
        className="text-sm text-amber-700 hover:underline dark:text-amber-300"
      >
        ← Voltar aos projetos
      </Link>

      <article className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white/85 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-900/85">
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100/80 px-4 py-2 dark:border-slate-700 dark:bg-slate-800/80">
          <span className="h-3 w-3 rounded-full bg-red-400" />
          <span className="h-3 w-3 rounded-full bg-yellow-400" />
          <span className="h-3 w-3 rounded-full bg-green-400" />
          <span className="ml-3 text-sm font-semibold">{project.group}</span>
        </div>

        <div className="p-6">
          <h1 className="text-3xl font-extrabold">{project.name}</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">{project.summary}</p>

          {/* tecnologias */}
          <div className="mt-4 flex flex-wrap gap-2">
            {project.techs.map((t) => (
              <span
                key={t}
                className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800 dark:bg-amber-900/40 dark:text-amber-200"
              >
                {t}
              </span>
            ))}
          </div>

          {/* descrição */}
          <p className="mt-6 whitespace-pre-line leading-relaxed text-slate-700 dark:text-slate-200">
            {project.description}
          </p>

          {/* prints */}
          {project.images.length > 0 && (
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.images.map((file) => (
                <a key={file} href={imgUrl(file)} target="_blank" rel="noopener noreferrer">
                  <img
                    src={imgUrl(file)}
                    alt={`Print do projeto ${project.name}`}
                    loading="lazy"
                    className="rounded-lg border border-slate-200 dark:border-slate-700"
                  />
                </a>
              ))}
            </div>
          )}

          {/* botões */}
          <div className="mt-8 flex flex-wrap gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} bg-slate-800 text-white hover:bg-slate-700 dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-white`}
              >
                Ver código
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} bg-amber-600 text-white hover:bg-amber-500`}
              >
                Ver online
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}