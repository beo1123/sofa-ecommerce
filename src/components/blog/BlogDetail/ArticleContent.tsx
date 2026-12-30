export default function ArticleContent({ content }: { content: string }) {
  return (
    <article
      className="
        max-w-none break-words
        text-[16px] sm:text-[17px] leading-[1.85] text-[var(--color-text-default)]

        [&_p]:mb-5
        [&_p]:leading-[1.85]

        [&_h1]:mb-4 [&_h1]:mt-10
        [&_h1]:text-2xl sm:[&_h1]:text-3xl [&_h1]:font-bold [&_h1]:leading-snug [&_h1]:tracking-tight [&_h1]:text-[var(--color-brand-400)]

        [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:pb-2
        [&_h2]:border-b [&_h2]:border-[var(--color-brand-100)]
        [&_h2]:text-xl sm:[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:leading-snug [&_h2]:tracking-tight [&_h2]:text-[var(--color-brand-400)]

        [&_h3]:mb-3 [&_h3]:mt-7
        [&_h3]:text-lg sm:[&_h3]:text-xl [&_h3]:font-semibold [&_h3]:leading-snug [&_h3]:text-[var(--color-brand-400)]

        [&_strong]:font-semibold [&_strong]:text-[var(--color-brand-400)]

        [&_ul]:my-5 [&_ul]:list-disc [&_ul]:space-y-2.5 [&_ul]:pl-6 [&_ul]:marker:text-[var(--color-brand-300)]
        [&_ol]:my-5 [&_ol]:list-decimal [&_ol]:space-y-2.5 [&_ol]:pl-6 [&_ol]:marker:font-semibold [&_ol]:marker:text-[var(--color-brand-300)]
        [&_li]:leading-[1.8]
        [&_li>p]:mb-1.5

        [&_blockquote]:my-6
        [&_blockquote]:border-l-4
        [&_blockquote]:border-[var(--color-brand-300)]
        [&_blockquote]:bg-[var(--color-bg-muted)]
        [&_blockquote]:px-5 [&_blockquote]:py-4
        [&_blockquote]:rounded-r-2xl
        [&_blockquote]:italic [&_blockquote]:text-[var(--color-brand-400)]
        [&_blockquote_p]:mb-0

        [&_hr]:my-8
        [&_hr]:border-t [&_hr]:border-[var(--color-brand-100)]

        [&_a]:font-medium [&_a]:text-[var(--color-brand-300)] [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-[var(--color-brand-400)]

        [&_img]:my-7 [&_img]:block [&_img]:h-auto [&_img]:w-full
        [&_img]:rounded-2xl [&_img]:border [&_img]:border-[var(--color-brand-100)]
        [&_img]:shadow-[0_10px_28px_-14px_color-mix(in_srgb,var(--color-brand-400)_20%,transparent)]
        [&_img]:object-cover
      "
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
