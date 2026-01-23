import { notFound } from "next/navigation";
import { getPack } from "../../../lib/store";

export default async function PackSharePage({
  params
}: {
  params: { packId: string };
}) {
  const { packId } = params;
  const pack = await getPack(packId);

  if (!pack) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#02050d] pb-16 text-slate-200">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="flex flex-col gap-6">
          <header className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 shadow-[0_12px_30px_rgba(2,5,13,0.6)] backdrop-blur">
            <p className="text-xs uppercase tracking-[0.35em] text-teal-200/70">Share Pack</p>
            <h1 className="text-3xl font-serif text-white">{pack.title}</h1>
            <p className="text-sm text-slate-400">
              Generated {new Date(pack.createdAt).toLocaleString()}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                className="rounded-full border border-teal-400/40 bg-teal-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-teal-100"
                href={`/api/export/pdf?packId=${pack.id}`}
              >
                Download PDF
              </a>
              <a
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200"
                href={`/api/export/html?packId=${pack.id}`}
              >
                View HTML Export
              </a>
              <a
                className="rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-100"
                href={`/api/export/anki?packId=${pack.id}`}
              >
                Anki CSV/TSV
              </a>
            </div>
          </header>

          <section className="rounded-3xl border border-white/10 bg-slate-950/60 p-6 shadow-[0_12px_30px_rgba(2,5,13,0.5)]">
            <h2 className="text-xl font-semibold text-white">Blueprint</h2>
            <ul className="mt-4 grid gap-2 text-sm text-slate-300">
              {pack.blueprint.topics.map((topic) => (
                <li key={topic.id} className="flex items-center justify-between">
                  <span>{topic.title}</span>
                  <span className="text-slate-500">{topic.weight}%</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl border border-white/10 bg-slate-950/60 p-6 shadow-[0_12px_30px_rgba(2,5,13,0.5)]">
            <h2 className="text-xl font-semibold text-white">Evidence-backed Notes</h2>
            <div className="mt-4 grid gap-6">
              {pack.notes.map((note) => (
                <article key={note.lectureId} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <h3 className="text-lg font-semibold text-white">
                    {note.lectureTitle}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">{note.summary}</p>
                  {note.keyTakeaways.length ? (
                    <ul className="mt-3 list-disc pl-5 text-sm text-slate-300">
                      {note.keyTakeaways.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                  {note.citations.length ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {note.citations.slice(0, 4).map((citation) => (
                        <a
                          key={`${note.lectureId}-${citation.timestamp}`}
                          href={citation.url}
                          className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300"
                        >
                          {citation.timestamp}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
