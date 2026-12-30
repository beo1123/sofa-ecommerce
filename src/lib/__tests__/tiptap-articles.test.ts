import { countWordsFromHtml, estimateReadingTimeMinutes, normalizeTiptapJson } from "@/lib/tiptap-extensions";

function createNullProto<T extends Record<string, unknown>>(entries: T): T {
  return Object.assign(Object.create(null), entries) as T;
}

function assertPlainPrototypes(value: unknown, path = "root") {
  if (value === null || value === undefined || typeof value !== "object") return;
  if (Array.isArray(value)) {
    value.forEach((item, idx) => assertPlainPrototypes(item, `${path}[${idx}]`));
    return;
  }
  expect(Object.getPrototypeOf(value)).toBe(Object.prototype);
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    assertPlainPrototypes(v, `${path}.${k}`);
  }
}

describe("Tiptap article serialization helpers", () => {
  it("normalizes null-prototype ProseMirror attrs (heading, orderedList, image, link) into plain objects", () => {
    const rawDoc = {
      type: "doc",
      content: [
        {
          type: "heading",
          attrs: createNullProto({ level: 2 }),
          content: [{ type: "text", text: "1. Quy trình đóng sofa" }],
        },
        {
          type: "orderedList",
          attrs: createNullProto({ start: 1, type: null }),
          content: [
            {
              type: "listItem",
              content: [
                {
                  type: "paragraph",
                  content: [
                    {
                      type: "text",
                      text: "Sofa Phạm Gia",
                      marks: [
                        {
                          type: "link",
                          attrs: createNullProto({
                            href: "https://sofaphamgia.com",
                            target: "_blank",
                            rel: "noopener noreferrer nofollow",
                            class: null,
                          }),
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "image",
          attrs: createNullProto({
            src: "https://res.cloudinary.com/demo/image/upload/sofa.jpg",
            alt: "Xưởng sofa",
            title: null,
            width: null,
            height: null,
          }),
        },
      ],
    };

    expect(Object.getPrototypeOf(rawDoc.content[0].attrs)).toBeNull();
    expect(Object.getPrototypeOf(rawDoc.content[1].attrs)).toBeNull();
    expect(Object.getPrototypeOf(rawDoc.content[2].attrs)).toBeNull();

    const normalized = normalizeTiptapJson(rawDoc);
    expect(normalized).not.toBeNull();
    assertPlainPrototypes(normalized);
    expect(normalized).toEqual(rawDoc);
  });

  it("returns null for empty or non-object inputs", () => {
    expect(normalizeTiptapJson(null)).toBeNull();
    expect(normalizeTiptapJson(undefined)).toBeNull();
  });

  it("counts words and estimates reading time from HTML", () => {
    expect(countWordsFromHtml("<p>Một hai ba bốn năm</p>")).toBe(5);
    expect(countWordsFromHtml("")).toBe(0);
    expect(estimateReadingTimeMinutes("<p>Một hai ba</p>")).toBe(1);
    const longHtml = `<p>${Array(500).fill("sofa").join(" ")}</p>`;
    expect(estimateReadingTimeMinutes(longHtml)).toBe(3);
  });
});
