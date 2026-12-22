
export interface LegalSection {
  id: string;
  heading: string;
  paras: string[];
}

export function LegalLayout({
  title, updated, intro, sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <div className="bg-[#f8f3ed]">

      {/* Header */}
      <section className="sec">
        <div className="wrap flex flex-col gap-4">
          <h1 className="t-h1-long text-[#151515]">
            {title}
          </h1>
          <p className="t-label text-[#434a4a]">
            Last updated · {updated}
          </p>
          <p className="t-body text-[#434a4a] max-w-[720px]">
            {intro}
          </p>
        </div>
      </section>

      {/* Body: TOC sidebar + article */}
      <section className="sec">
        <div className="wrap flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">

          {/* Table of contents */}
          <aside className="w-full lg:w-[260px] shrink-0 lg:sticky lg:top-24">
            <div className="bg-white rounded-[20px] border border-[#e8e0d8] p-6 lg:p-8 flex flex-col gap-4">
              <p className="t-eyebrow text-[#151515]">
                Contents
              </p>
              <nav className="flex flex-col gap-2.5" aria-label="Table of contents">
                {sections.map((s, i) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="t-small text-[#434a4a] hover:text-[#074240] transition-colors"
                  >
                    {i + 1}. {s.heading}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Article */}
          <article className="flex-1 max-w-[820px] flex flex-col gap-9 lg:gap-12">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="flex flex-col gap-4 scroll-mt-24">
                <h2 className="t-h2-sm text-[#151515]">
                  {i + 1}. {s.heading}
                </h2>
                {s.paras.map((p, j) => (
                  <p key={j} className="t-body text-[#434a4a]">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </article>
        </div>
      </section>
    </div>
  );
}
