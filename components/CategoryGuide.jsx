import Link from 'next/link';
import { HelpCircle } from 'lucide-react';

// Buying guide and FAQ shown under the products on a category page. Text comes from config/categoryContent.js.
const LINK = /\[([^\]]+)\]\((\/[^)]*)\)/g;

export const plainText = (text) => text.replace(LINK, '$1');

function RichText({ text }) {
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={m.index} href={m[2]} className="font-semibold text-amber-400 hover:underline">
        {m[1]}
      </Link>
    );
    last = m.index + m[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

export default function CategoryGuide({ content }) {
  return (
    <div className="pt-10 border-t border-slate-800 space-y-10">
      <div className="max-w-3xl space-y-8">
        {content.sections.map((s) => (
          <section key={s.heading} className="space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p} className="text-sm text-slate-300 leading-relaxed">
                <RichText text={p} />
              </p>
            ))}
          </section>
        ))}
      </div>

      {content.faq.length ? (
      <section className="max-w-3xl space-y-4">
        <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">Frequently asked questions</h2>
        {content.faq.map((item) => (
          <div key={item.q} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
            <h3 className="text-base font-bold text-white flex items-start gap-2.5">
              <HelpCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <span>{item.q}</span>
            </h3>
            <p className="text-sm text-slate-300 pl-7 leading-relaxed">
              <RichText text={item.a} />
            </p>
          </div>
        ))}
      </section>
      ) : null}
    </div>
  );
}
