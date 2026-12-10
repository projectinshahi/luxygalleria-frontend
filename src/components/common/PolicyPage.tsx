import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

type Block = { bullets?: string[]; text?: string };
type Section = { heading: string; blocks: Block[] };

// Text format: see lib/policies.ts. Wording is rendered verbatim; only layout is added.
export function parsePolicy(raw: string) {
  const [title, ...lines] = raw.trim().split("\n");
  const intro: Block[] = [];
  const sections: Section[] = [];
  for (const line of lines) {
    if (/^\d+\. /.test(line)) { sections.push({ heading: line, blocks: [] }); continue; }
    const blocks = sections.at(-1)?.blocks ?? intro;
    const last = blocks.at(-1);
    if (!line.startsWith("- ")) blocks.push({ text: line });
    else if (last?.bullets) last.bullets.push(line.slice(2));
    else blocks.push({ bullets: [line.slice(2)] });
  }
  return { title, intro, sections };
}

// "Label: rest" → bold label. A label never contains a period, so sentences are left alone.
function withLabel(text: string): ReactNode {
  const m = text.match(/^([^:.]{2,60}): (.*)$/);
  if (!m) return text;
  return <><strong className="font-semibold text-slate-900">{m[1]}:</strong> {m[2]}</>;
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) =>
    b.bullets ? (
      <ul key={i} className="list-disc pl-5 space-y-2 marker:text-[#A68B5B]">
        {b.bullets.map((t, j) => <li key={j}>{withLabel(t)}</li>)}
      </ul>
    ) : (
      <p key={i}>{withLabel(b.text!)}</p>
    )
  );
}

export default function PolicyPage({ text }: { text: string }) {
  const { title, intro, sections } = parsePolicy(text);
  return (
    <main id="top" className="bg-background">
      <section
        className="w-full px-5 pt-6 pb-8 md:pt-10 md:pb-12"
        style={{ background: "linear-gradient(135deg, #2C1810 0%, #5A3A1E 40%, #8B5E34 100%)" }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <div className="md:hidden flex justify-center mb-4">
            <Link
              href="/"
              className="inline-flex items-center min-h-[44px] gap-1.5 text-white/80 hover:text-white transition-colors text-xs font-semibold bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full border border-white/20"
            >
              <ChevronLeft size={14} />
              Back to Home
            </Link>
          </div>
          <p className="font-sans font-semibold text-[11px] md:text-xs tracking-[0.3em] uppercase text-[#E6D3B5] mb-3">Policy</p>
          <h1 className="font-serif font-normal text-[28px] sm:text-4xl lg:text-5xl text-white leading-[1.15] text-balance">
            {title}
          </h1>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-5 md:px-8 py-8 md:py-12 font-sans text-[15px] md:text-base leading-[1.7] text-slate-600 break-words">
        <div className="space-y-3">
          <Blocks blocks={intro} />
        </div>
        {sections.map((s) => (
          <section key={s.heading} className="mt-7 md:mt-9 pt-6 md:pt-7 border-t border-[#A68B5B]/20 space-y-3">
            <h2 className="font-serif font-medium text-xl md:text-2xl text-[#3D2516] leading-snug">{s.heading}</h2>
            <Blocks blocks={s.blocks} />
          </section>
        ))}
      </article>
    </main>
  );
}
