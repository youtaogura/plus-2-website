import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageTransition from '@/components/animations/PageTransition';
import FadeInUp from '@/components/animations/FadeInUp';
import StaggerContainer from '@/components/animations/StaggerContainer';
import StaggerItem from '@/components/animations/StaggerItem';
import ScaleOnHover from '@/components/animations/ScaleOnHover';
import Button from '@/components/animations/Button';

export default function Services() {
  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        {/* ヘッダー */}
        <section className="bg-blue-600 text-white py-16">
          <div className="container mx-auto px-4">
            <FadeInUp>
              <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
                サービス一覧
              </h1>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <p className="text-xl text-center opacity-90">
                あなたのビジネスに最適なソリューションを提供
              </p>
            </FadeInUp>
          </div>
        </section>

        {/* サービス一覧 */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <StaggerContainer className="grid lg:grid-cols-2 gap-8">
                {/* 業務効率化ツール開発 */}
                <StaggerItem>
                  <ScaleOnHover className="bg-white rounded-lg shadow-lg overflow-hidden h-full">
                    <div className="bg-blue-500 p-6 text-white">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                          <span className="text-2xl">🛠️</span>
                        </div>
                        <h2 className="text-2xl font-bold">
                          業務効率化ツール開発
                        </h2>
                      </div>
                      <p className="text-blue-100">
                        Excel や紙での手作業をWeb化・自動化
                      </p>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold mb-3">
                        こんな課題を解決
                      </h3>
                      <ul className="space-y-2 mb-6">
                        <li className="flex items-center text-gray-700">
                          <span className="text-green-500 mr-2">✓</span>
                          Excel管理の煩雑さ
                        </li>
                        <li className="flex items-center text-gray-700">
                          <span className="text-green-500 mr-2">✓</span>
                          手作業によるミス
                        </li>
                        <li className="flex items-center text-gray-700">
                          <span className="text-green-500 mr-2">✓</span>
                          複数人での情報共有
                        </li>
                      </ul>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">
                          費用目安: 10万円〜
                        </span>
                        <Link
                          href="/services/efficiency-tools"
                          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                        >
                          詳細を見る
                        </Link>
                      </div>
                    </div>
                  </ScaleOnHover>
                </StaggerItem>

                {/* MVP開発・新規事業支援 */}
                <StaggerItem>
                  <ScaleOnHover className="bg-white rounded-lg shadow-lg overflow-hidden h-full">
                    <div className="bg-green-500 p-6 text-white">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                          <span className="text-2xl">🚀</span>
                        </div>
                        <h2 className="text-2xl font-bold">
                          MVP開発・新規事業支援
                        </h2>
                      </div>
                      <p className="text-green-100">
                        アイデアを素早く形に。最小構成でスピード検証
                      </p>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold mb-3">
                        サービス内容
                      </h3>
                      <ul className="space-y-2 mb-6">
                        <li className="flex items-center text-gray-700">
                          <span className="text-green-500 mr-2">✓</span>
                          最小機能プロダクト開発
                        </li>
                        <li className="flex items-center text-gray-700">
                          <span className="text-green-500 mr-2">✓</span>
                          市場検証サポート
                        </li>
                        <li className="flex items-center text-gray-700">
                          <span className="text-green-500 mr-2">✓</span>
                          スケールアップ支援
                        </li>
                      </ul>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">
                          費用目安: 30万円〜
                        </span>
                        <Link
                          href="/services/mvp-dev"
                          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors"
                        >
                          詳細を見る
                        </Link>
                      </div>
                    </div>
                  </ScaleOnHover>
                </StaggerItem>

                {/* モバイルアプリ開発 */}
                <StaggerItem>
                  <ScaleOnHover className="bg-white rounded-lg shadow-lg overflow-hidden h-full">
                    <div className="bg-purple-500 p-6 text-white">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                          <span className="text-2xl">📱</span>
                        </div>
                        <h2 className="text-2xl font-bold">
                          モバイルアプリ開発
                        </h2>
                      </div>
                      <p className="text-purple-100">
                        iOS・Android対応のモバイルアプリケーション開発
                      </p>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold mb-3">対応範囲</h3>
                      <ul className="space-y-2 mb-6">
                        <li className="flex items-center text-gray-700">
                          <span className="text-green-500 mr-2">✓</span>
                          iOS・Android両対応
                        </li>
                        <li className="flex items-center text-gray-700">
                          <span className="text-green-500 mr-2">✓</span>
                          ネイティブ・ハイブリッド
                        </li>
                        <li className="flex items-center text-gray-700">
                          <span className="text-green-500 mr-2">✓</span>
                          ストア申請サポート
                        </li>
                      </ul>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">
                          費用目安: 50万円〜
                        </span>
                        <Link
                          href="/services/mobile-dev"
                          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition-colors"
                        >
                          詳細を見る
                        </Link>
                      </div>
                    </div>
                  </ScaleOnHover>
                </StaggerItem>

                {/* 既存システム改修 */}
                <StaggerItem>
                  <ScaleOnHover className="bg-white rounded-lg shadow-lg overflow-hidden h-full">
                    <div className="bg-orange-500 p-6 text-white">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                          <span className="text-2xl">🔧</span>
                        </div>
                        <h2 className="text-2xl font-bold">既存システム改修</h2>
                      </div>
                      <p className="text-orange-100">
                        レガシーシステムの改修・現代化
                      </p>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold mb-3">改修内容</h3>
                      <ul className="space-y-2 mb-6">
                        <li className="flex items-center text-gray-700">
                          <span className="text-green-500 mr-2">✓</span>
                          システム現代化
                        </li>
                        <li className="flex items-center text-gray-700">
                          <span className="text-green-500 mr-2">✓</span>
                          機能追加・改善
                        </li>
                        <li className="flex items-center text-gray-700">
                          <span className="text-green-500 mr-2">✓</span>
                          セキュリティ強化
                        </li>
                      </ul>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">
                          費用目安: 20万円〜
                        </span>
                        <Link
                          href="/services/legacy-support"
                          className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 transition-colors"
                        >
                          詳細を見る
                        </Link>
                      </div>
                    </div>
                  </ScaleOnHover>
                </StaggerItem>

                {/* AI・新規アイデア相談 */}
                <StaggerItem className="lg:col-span-2">
                  <ScaleOnHover className="bg-white rounded-lg shadow-lg overflow-hidden h-full">
                    <div className="bg-yellow-500 p-6 text-white">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-4">
                          <span className="text-2xl">🤝</span>
                        </div>
                        <h2 className="text-2xl font-bold">
                          AI・新規アイデア相談
                        </h2>
                      </div>
                      <p className="text-yellow-100">
                        「何から始めれば？」を一緒に考えます
                      </p>
                    </div>
                    <div className="p-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="text-lg font-semibold mb-3">
                            相談内容
                          </h3>
                          <ul className="space-y-2">
                            <li className="flex items-center text-gray-700">
                              <span className="text-green-500 mr-2">✓</span>
                              IT化の進め方
                            </li>
                            <li className="flex items-center text-gray-700">
                              <span className="text-green-500 mr-2">✓</span>
                              AI活用のアイデア
                            </li>
                            <li className="flex items-center text-gray-700">
                              <span className="text-green-500 mr-2">✓</span>
                              システム選定支援
                            </li>
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold mb-3">
                            サポート体制
                          </h3>
                          <ul className="space-y-2">
                            <li className="flex items-center text-gray-700">
                              <span className="text-green-500 mr-2">✓</span>
                              初回相談無料
                            </li>
                            <li className="flex items-center text-gray-700">
                              <span className="text-green-500 mr-2">✓</span>
                              継続サポート可能
                            </li>
                            <li className="flex items-center text-gray-700">
                              <span className="text-green-500 mr-2">✓</span>
                              実装まで一貫対応
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-6">
                        <span className="text-sm text-gray-500">
                          初回相談: 無料
                        </span>
                        <Link
                          href="/services/idea-consulting"
                          className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 transition-colors"
                        >
                          詳細を見る
                        </Link>
                      </div>
                    </div>
                  </ScaleOnHover>
                </StaggerItem>
              </StaggerContainer>
            </div>
          </div>
        </section>

        {/* CTA セクション */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 text-center">
            <FadeInUp>
              <h2 className="text-3xl font-bold mb-4">
                どのサービスが最適かわからない方へ
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <p className="text-xl text-gray-600 mb-8">
                お客様の状況に合わせて最適なソリューションをご提案いたします
              </p>
            </FadeInUp>
            <FadeInUp delay={0.4}>
              <Button>
                <Link
                  href="/contact"
                  className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors"
                >
                  無料相談を申し込む
                </Link>
              </Button>
            </FadeInUp>
          </div>
        </section>

        <Footer />
      </div>
    </PageTransition>
  );
}
