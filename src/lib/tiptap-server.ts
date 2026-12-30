import { generateHTML } from "@tiptap/html/server";
import type { JSONContent } from "@tiptap/core";
import { createTiptapRenderExtensions } from "@/lib/tiptap-extensions";

const XHTML_NAMESPACE_ATTR = /\sxmlns="http:\/\/www\.w3\.org\/1999\/xhtml"/g;

/**
 * Renders Tiptap JSON to HTML safely in a Node.js Server Component environment
 * using `@tiptap/html/server`, falling back to stored HTML if bodyJson is absent or invalid.
 */
export function renderArticleBodyHtml(bodyJson: unknown, fallbackHtml: string): string {
  if (
    bodyJson &&
    typeof bodyJson === "object" &&
    !Array.isArray(bodyJson) &&
    (bodyJson as { type?: unknown }).type === "doc"
  ) {
    try {
      const html = generateHTML(bodyJson as JSONContent, createTiptapRenderExtensions());
      return html.replace(XHTML_NAMESPACE_ATTR, "");
    } catch {
      return fallbackHtml;
    }
  }
  return fallbackHtml;
}
