import Link from "next/link";
import type { ContentCell, ToolContent, VerifiedShortcuts } from "@/content/tools/types";

/**
 * Batch 6 full-standard rendering: intent sections, comparison tables,
 * visible FAQs. Server-rendered (no client hooks) so the content and the
 * matching FAQPage schema are both in raw HTML.
 */

const Cell = ({ cell }: { cell: ContentCell }) =>
  typeof cell === "string" ? (
    <>{cell}</>
  ) : (
    <Link href={cell.href} className="text-primary hover:underline font-medium">
      {cell.text}
    </Link>
  );

export const ToolContentFaqs = ({ content }: { content: ToolContent }) =>
  content.faqs.length > 0 ? (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-5">Frequently asked questions</h2>
      <div className="space-y-4 max-w-3xl">
        {content.faqs.map((faq) => (
          <div key={faq.q}>
            <h3 className="font-bold mb-1">{faq.q}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </div>
    </section>
  ) : null;

export const ToolContentSections = ({
  content,
  includeFaqs = true,
}: {
  content: ToolContent;
  includeFaqs?: boolean;
}) => (
  <>
    {content.sections.map((section) => (
      <section key={section.heading} className="mb-10">
        <h2 className="text-2xl font-bold mb-3">{section.heading}</h2>
        {section.paragraphs?.map((p) => (
          <p key={p.slice(0, 40)} className="text-muted-foreground leading-relaxed max-w-3xl mb-4">
            {p}
          </p>
        ))}
        {section.bullets && (
          <ul className="space-y-2 max-w-3xl mb-4">
            {section.bullets.map((b) => (
              <li key={b.slice(0, 40)} className="flex gap-2 text-sm leading-relaxed">
                <span className="text-primary shrink-0">✓</span>
                <span className="text-muted-foreground">{b}</span>
              </li>
            ))}
          </ul>
        )}
        {section.table && (
          <div className="overflow-x-auto rounded-3xl border border-border bg-[#0d0d0d] shadow-sm mb-4">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-widest text-muted-foreground">
                  {section.table.headers.map((h) => (
                    <th key={h} className="px-4 py-3">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.table.rows.map((row, i) => (
                  <tr key={i} className="border-t border-border align-top">
                    {row.map((cell, j) => (
                      <td key={j} className="px-4 py-3 text-muted-foreground leading-relaxed">
                        <Cell cell={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {section.note && (
          <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">{section.note}</p>
        )}
      </section>
    ))}

    {includeFaqs && <ToolContentFaqs content={content} />}
  </>
);

export const VerifiedShortcutsSections = ({ set }: { set: VerifiedShortcuts }) => (
  <>
    <p className="text-muted-foreground leading-relaxed max-w-3xl mb-8">{set.directAnswer}</p>

    {set.groups.map((group) => (
      <section key={group.heading} className="mb-10">
        <h2 className="text-2xl font-bold mb-4">{group.heading}</h2>
        <div className="overflow-x-auto rounded-3xl border border-border bg-[#0d0d0d] shadow-sm">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-widest text-muted-foreground">
                <th className="px-4 py-3">Action</th>
                <th className="px-4 py-3">Windows</th>
                <th className="px-4 py-3">Mac</th>
              </tr>
            </thead>
            <tbody>
              {group.rows.map((row) => (
                <tr key={row.action} className="border-t border-border align-top">
                  <td className="px-4 py-3 text-white leading-relaxed">{row.action}</td>
                  <td className="px-4 py-3">
                    <kbd className="px-2 py-1 rounded border border-border bg-[#111111] font-mono text-[11px] text-white whitespace-nowrap">
                      {row.windows}
                    </kbd>
                  </td>
                  <td className="px-4 py-3">
                    <kbd className="px-2 py-1 rounded border border-border bg-[#111111] font-mono text-[11px] text-white whitespace-nowrap">
                      {row.mac}
                    </kbd>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    ))}

    <section className="mb-10 max-w-3xl">
      <h2 className="text-2xl font-bold mb-3">Good to know</h2>
      <ul className="space-y-2">
        {set.notes.map((note) => (
          <li key={note.slice(0, 40)} className="flex gap-2 text-sm leading-relaxed">
            <span className="text-primary shrink-0">✓</span>
            <span className="text-muted-foreground">{note}</span>
          </li>
        ))}
      </ul>
      <p className="text-xs font-mono text-muted-foreground mt-4">{set.sourceLabel}</p>
    </section>

    {set.faqs.length > 0 && (
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-5">Frequently asked questions</h2>
        <div className="space-y-4 max-w-3xl">
          {set.faqs.map((faq) => (
            <div key={faq.q}>
              <h3 className="font-bold mb-1">{faq.q}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    )}
  </>
);
