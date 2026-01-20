import React, { useCallback } from "react";
import { Card } from "../../ui/Card";
import { Badge } from "../../ui/Badge";
import { buildEvidenceItems } from "../../../lib/evidence";
import type { EvidenceItem, NoteDocument, VisualReference } from "../../../lib/types";

interface EvidenceMapProps {
  notes: NoteDocument[];
}

type TimelineEntry = {
  id: string;
  timestamp: string;
  label: string;
  visual?: VisualReference;
  verification: EvidenceItem["verification"];
};

const buildTimelineEntries = (items: EvidenceItem[]): TimelineEntry[] =>
  items.map((item) => ({
    id: item.id,
    timestamp: item.timestamps[0] ?? "--:--",
    label: item.sectionHeading,
    visual: item.visuals?.[0],
    verification: item.verification
  }));

const renderVisual = (visual: VisualReference) => {
  if (visual.sprite) {
    const sprite = visual.sprite;
    const scale = 1.4;
    const width = sprite.width * scale;
    const height = sprite.height * scale;
    const backgroundSize = `${sprite.columns * sprite.width * scale}px ${
      sprite.rows * sprite.height * scale
    }px`;
    const backgroundPosition = `-${sprite.col * sprite.width * scale}px -${
      sprite.row * sprite.height * scale
    }px`;

    return (
      <div
        className="rounded-xl border border-white/10 bg-white/5 shadow-sm"
        style={{ width, height, backgroundImage: `url('${sprite.spriteUrl}')`, backgroundSize, backgroundPosition }}
        aria-label={visual.description}
      />
    );
  }

  return (
    <img
      src={visual.url}
      alt={visual.description}
      loading="lazy"
      className="h-32 w-full rounded-xl border border-white/10 object-cover"
    />
  );
};

export const EvidenceMap: React.FC<EvidenceMapProps> = ({ notes }) => {
  const handleJump = useCallback((id: string) => {
    if (typeof window === "undefined") return;
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  if (!notes.length) {
    return (
      <Card className="bg-white/5 border-white/10 p-6 text-center text-slate-400">
        No evidence map available yet. Generate a pack to see anchored claims and visuals.
      </Card>
    );
  }

  return (
    <div className="grid gap-6">
      {notes.map((note) => {
        const evidence = note.evidence?.length ? note.evidence : buildEvidenceItems(note);
        const timeline = buildTimelineEntries(evidence);

        return (
          <Card key={note.lectureId} variant="glass" className="border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Evidence Map</p>
                <h3 className="text-xl font-serif text-white">{note.lectureTitle}</h3>
              </div>
              <Badge color={note.verified ? "success" : "warning"}>
                {note.verified ? "Verified" : "Needs Review"}
              </Badge>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
              <div className="space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Timeline Anchors
                </div>
                <div className="space-y-3">
                  {timeline.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => handleJump(entry.id)}
                      className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-left transition hover:border-amber-500/40 hover:bg-white/10"
                    >
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>{entry.timestamp}</span>
                        <span className={entry.verification === "supported" ? "text-emerald-300" : "text-amber-300"}>
                          {entry.verification === "supported" ? "Verified" : "Review"}
                        </span>
                      </div>
                      <div className="mt-2 text-sm font-semibold text-white line-clamp-2">
                        {entry.label}
                      </div>
                      {entry.visual ? (
                        <div className="mt-3">{renderVisual(entry.visual)}</div>
                      ) : null}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {evidence.map((item) => (
                  <div
                    key={item.id}
                    id={item.id}
                    className="rounded-2xl border border-white/10 bg-slate-950/30 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h4 className="text-lg font-semibold text-amber-300">{item.sectionHeading}</h4>
                      <Badge color={item.verification === "supported" ? "success" : "warning"}>
                        {item.verification === "supported" ? "Supported" : "Needs Review"}
                      </Badge>
                    </div>

                    {item.bullets.length ? (
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-200">
                        {item.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    ) : null}

                    {item.citations.length ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.citations.map((citation) => (
                          <a
                            key={`${item.id}-${citation.timestamp}`}
                            href={citation.url}
                            className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300 hover:text-white"
                            target="_blank"
                            rel="noreferrer"
                          >
                            {citation.timestamp}
                          </a>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-4 text-xs text-slate-500">No timestamped evidence available.</div>
                    )}

                    {item.visuals.length ? (
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {item.visuals.map((visual) => (
                          <figure key={`${item.id}-${visual.timestamp}`} className="space-y-2">
                            {renderVisual(visual)}
                            <figcaption className="text-xs text-slate-400">
                              {visual.timestamp} · {visual.description}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};
