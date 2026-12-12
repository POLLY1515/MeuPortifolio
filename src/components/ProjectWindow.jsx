import { Link } from "react-router-dom";

export default function ProjectWindow({ group }) {
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white/80 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      {/* barra da "janela" */}
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100/80 px-4 py-2 dark:border-slate-700 dark:bg-slate-800/80">
        <span className="h-3 w-3 rounded-full bg-red-400" />
        <span className="h-3 w-3 rounded-full bg-yellow-400" />
        <span className="h-3 w-3 rounded-full bg-green-400" />
        <h3 className="ml-3 text-sm font-semibold">{group.title}</h3>
      </div>

      <div className="divide-y divide-slate-200 dark:divide-slate-700">
        {group.projects.map((p) => (
          <div key={p.slug} className="p-4">
            <h4 className="font-semibold">{p.name}</h4>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{p.summary}</p>
            <Link
              to={`/projeto/${p.slug}`}
              className="mt-3 inline-block text-sm font-medium text-amber-700 hover:underline dark:text-amber-300"
            >
              Ver projeto →
            </Link>
          </div>
        ))}
      </div>
    </article>
  );
}