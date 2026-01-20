import { EvidenceItem, NoteDocument } from "./types";

export function extractInlineImage(visual: { url: string }) {
  const match = /^data:([^;]+);base64,(.+)$/.exec(visual.url);
  if (!match) return null;
  return { mimeType: match[1], data: match[2] };
}

export function attachEvidenceToNote(note: NoteDocument) {
  return {
    ...note,
    evidence: buildEvidenceItems(note)
  };
}

export function buildEvidenceItems(note: NoteDocument): EvidenceItem[] {
  const noteCitations = note.citations ?? [];
  const noteVisuals = note.visuals ?? [];

  return note.sections.map((section, index) => {
    const timestampSet = new Set(section.timestamps);
    const matchedCitations = noteCitations.filter((citation) =>
      timestampSet.has(citation.timestamp)
    );
    const matchedVisuals = noteVisuals.filter((visual) =>
      timestampSet.has(visual.timestamp)
    );

    return {
      id: `${note.lectureId}-e${index + 1}`,
      sectionHeading: section.heading,
      bullets: section.bullets,
      timestamps: section.timestamps,
      citations: matchedCitations.length ? matchedCitations : noteCitations.slice(0, 2),
      visuals: matchedVisuals.length ? matchedVisuals : noteVisuals.slice(0, 2),
      verification: note.verified ? "supported" : "needs_review"
    };
  });
}
