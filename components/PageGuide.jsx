import CategoryGuide, { plainText } from '@/components/CategoryGuide';
import JsonLd from '@/components/JsonLd';

// Buying guide, FAQ and matching FAQPage structured data for standalone pages. Text comes from config/pageContent.js.
export default function PageGuide({ content }) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: plainText(item.a) },
    })),
  };
  return (
    <>
      <JsonLd data={faqSchema} />
      <CategoryGuide content={content} />
    </>
  );
}
