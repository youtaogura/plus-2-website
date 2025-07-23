import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTransition from "@/components/animations/PageTransition";
import TypeWriter from "@/components/animations/TypeWriter";
import FadeInUp from "@/components/animations/FadeInUp";
import StaggerContainer from "@/components/animations/StaggerContainer";
import StaggerItem from "@/components/animations/StaggerItem";
import ScaleOnHover from "@/components/animations/ScaleOnHover";
import Button from "@/components/animations/Button";

export default function Home() {
  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        {/* ヒーローセクション */}
        <section className="relative text-white py-20 overflow-hidden bg-blue-900">
          {/* SVG背景 */}
          <div className="absolute inset-0 z-0">
            {/* 背景SVG - セクション全体に収める */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
              <image href="/top/bg-15.svg" x="0" y="0" width="1200" height="600"/>
            </svg>
            
            {/* Computer.svg - 左下に配置 */}
            <div className="absolute bottom-[-5%] right-[-15%] md:bottom-[-30%] md:right-[5%]">
              <img src="/top/Computer.svg" alt="" className="w-70 h-70 md:w-100 md:h-100" />
            </div>
            
            {/* man_with_documents.svg - Computer.svgの右側（右下）に配置 */}
            <div className="absolute bottom-[-10%] right-[5%] md:bottom-[-40%] md:right-[15%]">
              <img src="/top/man_with_documents.svg" alt="" className="w-90 h-90 md:w-140 md:h-140" />
            </div>
            
            <div className="absolute inset-0">
              <div className="absolute inset-y-12 inset-x-0 bg-blue-900/70"></div>
            </div>
          </div>
          
          {/* コンテンツ */}
          <div className="container mx-auto px-4 text-center relative z-10">
            <TypeWriter 
              text="その IT 化、無理だと思っていませんか？"
              className="text-4xl md:text-6xl font-bold mb-6 block"
            />
            <FadeInUp delay={1.5}>
              <p className="text-xl md:text-2xl mb-8 opacity-90">
                生成 AI × 小規模開発で、あきらめていた DX が実現できます。
              </p>
            </FadeInUp>
            <FadeInUp delay={2}>
              <p className="text-lg mb-8 opacity-80">
                低コスト・短納期でまず形に。
              </p>
            </FadeInUp>
            <FadeInUp delay={2.5}>
              <Button>
                <Link 
                  href="/contact"
                  className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors"
                >
                  無料で相談する
                </Link>
              </Button>
            </FadeInUp>
          </div>
        </section>

        {/* 共感セクション（課題提示） */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <FadeInUp>
              <h2 className="text-3xl font-bold text-center mb-12">こんなお悩みありませんか？</h2>
            </FadeInUp>
            <StaggerContainer className="grid md:grid-cols-3 gap-8">
              <StaggerItem>
                <div className="text-center p-6">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">💸</span>
                  </div>
                  <p className="text-gray-700">
                    開発会社に相談したら高額な見積もりで断念した
                  </p>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="text-center p-6">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📊</span>
                  </div>
                  <p className="text-gray-700">
                    エクセル管理が煩雑で業務に支障が出ている
                  </p>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="text-center p-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">❓</span>
                  </div>
                  <p className="text-gray-700">
                    Web サービスを試したいが、何から始めればいいか分からない
                  </p>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* 解決アプローチ紹介 */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <FadeInUp>
              <h2 className="text-3xl font-bold text-center mb-12">プラスツーシステムの解決アプローチ</h2>
            </FadeInUp>
            <StaggerContainer className="grid md:grid-cols-3 gap-8">
              <StaggerItem>
                <ScaleOnHover className="bg-white rounded-lg shadow-md p-6 text-center h-full">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">小規模でも依頼できる</h3>
                  <p className="text-gray-600">
                    従来の開発会社では対応が難しい小さなIT導入ニーズにも柔軟に対応
                  </p>
                </ScaleOnHover>
              </StaggerItem>
              <StaggerItem>
                <ScaleOnHover className="bg-white rounded-lg shadow-md p-6 text-center h-full">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🤖</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">生成 AI で効率化された開発</h3>
                  <p className="text-gray-600">
                    最新の生成AI技術を活用し、開発コストを大幅に削減
                  </p>
                </ScaleOnHover>
              </StaggerItem>
              <StaggerItem>
                <ScaleOnHover className="bg-white rounded-lg shadow-md p-6 text-center h-full">
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">スピーディかつ丁寧な対応</h3>
                  <p className="text-gray-600">
                    一人体制だからこそ実現できる、素早い意思決定と手厚いサポート
                  </p>
                </ScaleOnHover>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* サービス紹介カード */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <FadeInUp>
              <h2 className="text-3xl font-bold text-center mb-12">サービス一覧</h2>
            </FadeInUp>
            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <StaggerItem>
                <ScaleOnHover className="bg-white rounded-lg shadow-md overflow-hidden h-full">
                  <div className="p-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-xl">🛠️</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">業務効率化ツール開発</h3>
                    <p className="text-gray-600 mb-4">
                      Excel や紙での手作業をWeb化・自動化
                    </p>
                    <Link 
                      href="/services/efficiency-tools"
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      詳細を見る →
                    </Link>
                  </div>
                </ScaleOnHover>
              </StaggerItem>
              
              <StaggerItem>
                <ScaleOnHover className="bg-white rounded-lg shadow-md overflow-hidden h-full">
                  <div className="p-6">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-xl">🚀</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">MVP 開発・新規事業支援</h3>
                    <p className="text-gray-600 mb-4">
                      アイデアを素早く形に。最小構成でスピード検証
                    </p>
                    <Link 
                      href="/services/mvp-dev"
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      詳細を見る →
                    </Link>
                  </div>
                </ScaleOnHover>
              </StaggerItem>

              <StaggerItem>
                <ScaleOnHover className="bg-white rounded-lg shadow-md overflow-hidden h-full">
                  <div className="p-6">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-xl">📱</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">モバイルアプリ開発</h3>
                    <p className="text-gray-600 mb-4">
                      iOS・Android対応のモバイルアプリケーション開発
                    </p>
                    <Link 
                      href="/services/mobile-dev"
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      詳細を見る →
                    </Link>
                  </div>
                </ScaleOnHover>
              </StaggerItem>

              <StaggerItem>
                <ScaleOnHover className="bg-white rounded-lg shadow-md overflow-hidden h-full">
                  <div className="p-6">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-xl">🔧</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">既存システム改修</h3>
                    <p className="text-gray-600 mb-4">
                      レガシーシステムの改修・現代化
                    </p>
                    <Link 
                      href="/services/legacy-support"
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      詳細を見る →
                    </Link>
                  </div>
                </ScaleOnHover>
              </StaggerItem>

              <StaggerItem>
                <ScaleOnHover className="bg-white rounded-lg shadow-md overflow-hidden h-full">
                  <div className="p-6">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-xl">🤝</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">AI・新規アイデア相談</h3>
                    <p className="text-gray-600 mb-4">
                      「何から始めれば？」を一緒に考えます
                    </p>
                    <Link 
                      href="/services/idea-consulting"
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      詳細を見る →
                    </Link>
                  </div>
                </ScaleOnHover>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

      {/* 想定事例ストーリー */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <FadeInUp>
            <h2 className="text-3xl font-bold text-center mb-12">導入事例</h2>
          </FadeInUp>
          <StaggerContainer className="grid md:grid-cols-2 gap-8">
            <StaggerItem>
              <ScaleOnHover className="bg-white rounded-lg shadow-md overflow-hidden h-full">
                <div className="p-6">
                  <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                    <span className="text-2xl">🏥</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">整体院様</h3>
                  <p className="text-gray-600">
                    紙の予約帳をやめてWeb予約システムに切り替え。患者様の利便性向上と予約管理の効率化を実現。
                  </p>
                </div>
              </ScaleOnHover>
            </StaggerItem>
            
            <StaggerItem>
              <ScaleOnHover className="bg-white rounded-lg shadow-md overflow-hidden h-full">
                <div className="p-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <span className="text-2xl">📋</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">中小企業様</h3>
                  <p className="text-gray-600">
                    Excelベースの顧客管理をWebアプリ化。複数名での同時利用とデータの一元管理を実現。
                  </p>
                </div>
              </ScaleOnHover>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* よくある質問（抜粋） */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <FadeInUp>
            <h2 className="text-3xl font-bold text-center mb-12">よくある質問</h2>
          </FadeInUp>
          <StaggerContainer className="max-w-3xl mx-auto space-y-4">
            <StaggerItem>
              <ScaleOnHover className="bg-white rounded-lg shadow-md">
                <details>
                  <summary className="p-6 cursor-pointer font-semibold">
                    小規模なプロジェクトでも対応してもらえますか？
                  </summary>
                  <div className="px-6 pb-6 text-gray-600">
                    はい、小規模なプロジェクトこそ当社の得意分野です。10万円程度の予算から対応可能です。
                  </div>
                </details>
              </ScaleOnHover>
            </StaggerItem>
            
            <StaggerItem>
              <ScaleOnHover className="bg-white rounded-lg shadow-md">
                <details>
                  <summary className="p-6 cursor-pointer font-semibold">
                    開発期間はどの程度かかりますか？
                  </summary>
                  <div className="px-6 pb-6 text-gray-600">
                    プロジェクトの規模にもよりますが、簡単な業務効率化ツールであれば1〜2週間、MVPレベルのWebアプリケーションでも1〜2ヶ月程度で完成します。
                  </div>
                </details>
              </ScaleOnHover>
            </StaggerItem>
            
            <StaggerItem>
              <ScaleOnHover className="bg-white rounded-lg shadow-md">
                <details>
                  <summary className="p-6 cursor-pointer font-semibold">
                    保守・運用のサポートはありますか？
                  </summary>
                  <div className="px-6 pb-6 text-gray-600">
                    はい、継続的な保守・運用サポートも提供しています。月額数千円からの軽量なプランもご用意しています。
                  </div>
                </details>
              </ScaleOnHover>
            </StaggerItem>
          </StaggerContainer>
          
          <FadeInUp delay={0.3}>
            <div className="text-center mt-8">
              <Link 
                href="/faq"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                すべての質問を見る →
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>

      <Footer />
      </div>
    </PageTransition>
  );
}