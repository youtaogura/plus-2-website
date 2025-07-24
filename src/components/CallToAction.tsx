import Link from 'next/link';
import FadeInUp from '@/components/animations/FadeInUp';
import Button from '@/components/animations/Button';

export default function CallToAction() {
  return (
    <section className="py-16 bg-slate-700 text-white relative">
      <div className="container mx-auto px-4 text-center relative z-10">
        <FadeInUp>
          <h2 className="text-3xl font-bold mb-4">
            まずはお気軽にご相談ください
          </h2>
        </FadeInUp>
        <FadeInUp>
          <p className="mb-8">アイデアの実現につながるご提案をいたします</p>
        </FadeInUp>
        <FadeInUp>
          <Button className="inline-block text-white bg-violet-600 px-8 py-4 rounded-lg font-semibold text-lg">
            <Link href="/contact">無料で相談する</Link>
          </Button>
        </FadeInUp>
      </div>
    </section>
  );
}