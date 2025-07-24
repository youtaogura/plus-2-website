import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">
              株式会社プラスツーシステム
            </h3>
            <p className="text-slate-400 text-sm">
              小さく始めて、大きな成果へ。
              <br />
              スモールスタートで、あなたのアイデアを素早く形に。
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">サービス</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/services/efficiency-tools"
                  className="text-slate-400 hover:text-white"
                >
                  業務効率化ツール
                </Link>
              </li>
              <li>
                <Link
                  href="/services/mvp-dev"
                  className="text-slate-400 hover:text-white"
                >
                  MVP開発
                </Link>
              </li>
              <li>
                <Link
                  href="/services/mobile-dev"
                  className="text-slate-400 hover:text-white"
                >
                  モバイルアプリ開発
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">会社情報</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-slate-400 hover:text-white">
                  会社概要
                </Link>
              </li>
              <li>
                <Link href="/flow" className="text-slate-400 hover:text-white">
                  開発の流れ
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-slate-400 hover:text-white">
                  よくある質問
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">お問い合わせ</h4>
            <Link
              href="/contact"
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors text-sm"
            >
              無料相談はこちら
            </Link>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-sm text-slate-400">
          <p>&copy; 2024 株式会社プラスツーシステム. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
