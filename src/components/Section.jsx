export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-4 py-12">
      <div className="rounded-xl border border-slate-200 bg-white/80 p-6 backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
        <h2 className="mb-3 text-2xl font-bold">{title}</h2>
        {children}
      </div>
    </section>
  );
}