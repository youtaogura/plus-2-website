import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <Link href="/services">
            <h4 className="font-semibold hover:text-violet-300 transition-colors">
              株式会社プラスツーシステム
            </h4>
          </Link>

          <Link href="/about">
            <h4 className="font-semibold hover:text-violet-300 transition-colors">
              会社概要
            </h4>
          </Link>

          <Link href="/services">
            <h4 className="font-semibold hover:text-violet-300 transition-colors">
              サービス
            </h4>
          </Link>

          <Link href="/contact">
            <h4 className="font-semibold hover:text-violet-300 transition-colors">
              お問い合わせ
            </h4>
          </Link>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-sm text-slate-400">
          <p>&copy; 2025 株式会社プラスツーシステム. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
