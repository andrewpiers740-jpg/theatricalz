import Link from 'next/link';
import PageSchema from '@/components/PageSchema';
import { Percent, ChevronRight, Tag, ShieldCheck } from 'lucide-react';
import { SITE } from '@/config/site';
import { PRODUCTS } from '@/config/products';
import ProductCard from '@/components/ProductCard';
import { cardProduct } from '@/lib/cardProduct';
import PageGuide from '@/components/PageGuide';
import { PAGE_CONTENT } from '@/config/pageContent';

const content = PAGE_CONTENT.clearance;

export const metadata = {
  title: content.title,
  description: content.description,
  alternates: {
    canonical: `https://${SITE.domain}/clearance/`,
  },
  other: {
    'og:updated_time': new Date().toISOString(),
  },
};

export default function ClearancePage() {
  const clearanceItems = PRODUCTS.filter((p) => p.originalPrice || p.badge === 'Best Value' || p.badge === 'Popular');

  return (
    <div className="bg-slate-950 min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      <PageSchema type="WebPage" path="/clearance/" name={content.h1} description={content.description} />
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/" className="hover:text-amber-400 transition">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-white font-medium">Clearance & Ex-Demo</span>
      </nav>

      <div className="pb-6 border-b border-slate-800 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/60 text-red-400 text-xs font-bold border border-red-900/40">
          <Percent className="w-3.5 h-3.5" />
          <span>REDUCED PRICES & EX-DEMO</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">
          {content.h1}
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
          {content.intro}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {clearanceItems.map((product) => (
          <ProductCard key={product.slug} product={cardProduct(product)} />
        ))}
      </div>

      <PageGuide content={content} />
    </div>
  );
}
