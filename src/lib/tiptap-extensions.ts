import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";

export function createTiptapRenderExtensions() {
  return [
    StarterKit.configure({
      heading: { levels: [1, 2, 3] },
      link: {
        openOnClick: false,
        autolink: true,
        defaultProtocol: "https",
      },
    }),
    Image.configure({
      inline: false,
      allowBase64: false,
    }),
  ];
}

/**
 * ProseMirror creates node/mark `attrs` objects with `Object.create(null)` (null prototype)
 * for nodes such as heading (h1-h3), orderedList (ol), image (img), and link (a).
 * React Flight Server Actions reject null-prototype objects during client -> server serialization.
 * Round-tripping through JSON guarantees plain `Object.prototype` objects at every nesting level.
 */
export function normalizeTiptapJson(doc: Record<string, unknown> | null | undefined): Record<string, unknown> | null {
  if (!doc || typeof doc !== "object" || Array.isArray(doc)) {
    return null;
  }
  try {
    const cloned = JSON.parse(JSON.stringify(doc));
    if (cloned && typeof cloned === "object" && !Array.isArray(cloned)) {
      return cloned as Record<string, unknown>;
    }
    return null;
  } catch {
    return null;
  }
}

export function countWordsFromHtml(html: string | null | undefined): number {
  if (!html) return 0;
  const text = html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return 0;
  return text.split(" ").length;
}

export function estimateReadingTimeMinutes(html: string | null | undefined, wordsPerMinute = 220): number {
  const words = countWordsFromHtml(html);
  if (words === 0) return 1;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}
