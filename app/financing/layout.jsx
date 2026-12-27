import { SITE } from '@/config/site';
import PageGuide from '@/components/PageGuide';
import { PAGE_CONTENT } from '@/config/pageContent';

const content = PAGE_CONTENT.financing;

export const metadata = {
  title: content.title,
  description: content.description,
  alternates: { canonical: `https://${SITE.domain}/financing/` },
  robots: { index: true, follow: true },
};

export default function Layout({ children }) {
  return (
    <>
      {children}
      <div className="bg-slate-950 pb-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <PageGuide content={content} />
      </div>
    </>
  );
}
