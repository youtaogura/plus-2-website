import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageTransition from '@/components/animations/PageTransition';
import FadeInUp from '@/components/animations/FadeInUp';
import StaggerContainer from '@/components/animations/StaggerContainer';
import StaggerItem from '@/components/animations/StaggerItem';
import ScaleOnHover from '@/components/animations/ScaleOnHover';
import Button from '@/components/animations/Button';

export default function Flow() {
  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        {/* ヘッダー */}
        <section className="bg-blue-600 text-white py-16">
          <div className="container mx-auto px-4">
            <FadeInUp>
              <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
                ご相談〜開発の流れ
              </h1>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <p className="text-xl text-center opacity-90">
                安心してお任せいただけるよう、明確なプロセスでサポートします
              </p>
            </FadeInUp>
          </div>
        </section>

        {/* メインフロー */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <StaggerContainer className="space-y-12">
                {/* ステップ1 */}
                <StaggerItem>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mr-8">
                      <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center">
                        <span className="text-xl font-bold">1</span>
                      </div>
                      <div className="w-1 h-24 bg-blue-200 mx-auto mt-4"></div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-4">ヒアリング</h3>
                      <div className="bg-blue-50 rounded-lg p-6">
                        <h4 className="font-semibold mb-3">🎯 実施内容</h4>
                        <ul className="space-y-2 mb-4">
                          <li className="flex items-start">
                            <span className="text-blue-600 mr-2 mt-1">•</span>
                            <span>現在の業務フローと課題の詳細ヒアリング</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-blue-600 mr-2 mt-1">•</span>
                            <span>理想的な業務状態・目標の明確化</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-blue-600 mr-2 mt-1">•</span>
                            <span>予算感・スケジュール希望の確認</span>
                          </li>
                          <li className="flex items-start">
                            <span className="text-blue-600 mr-2 mt-1">•</span>
                            <span>技術的な制約・要件の整理</span>
                          </li>
                        </ul>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-blue-600 font-medium">
                            所要時間: 60-90分
                          </span>
                          <span className="text-sm text-blue-600 font-medium">
                            方法: オンライン or 対面
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </StaggerItem>

                {/* ステップ2 */}
                <div className="flex items-start">
                  <div className="flex-shrink-0 mr-8">
                    <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center">
                      <span className="text-xl font-bold">2</span>
                    </div>
                    <div className="w-1 h-24 bg-green-200 mx-auto mt-4"></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4">
                      方針提案と概算見積
                    </h3>
                    <div className="bg-green-50 rounded-lg p-6">
                      <h4 className="font-semibold mb-3">📋 お渡しするもの</h4>
                      <ul className="space-y-2 mb-4">
                        <li className="flex items-start">
                          <span className="text-green-600 mr-2 mt-1">•</span>
                          <span>システム化の方針と推奨アプローチ</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-600 mr-2 mt-1">•</span>
                          <span>機能一覧と優先順位</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-600 mr-2 mt-1">•</span>
                          <span>概算見積書（工数・費用・期間）</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-green-600 mr-2 mt-1">•</span>
                          <span>画面イメージ・機能概要書</span>
                        </li>
                      </ul>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-green-600 font-medium">
                          期間: 3-5営業日
                        </span>
                        <span className="text-sm text-green-600 font-medium">
                          費用: 無料
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ステップ3 */}
                <div className="flex items-start">
                  <div className="flex-shrink-0 mr-8">
                    <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center">
                      <span className="text-xl font-bold">3</span>
                    </div>
                    <div className="w-1 h-24 bg-purple-200 mx-auto mt-4"></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4">要件定義・開発</h3>
                    <div className="bg-purple-50 rounded-lg p-6">
                      <h4 className="font-semibold mb-3">⚙️ 開発プロセス</h4>
                      <ul className="space-y-2 mb-4">
                        <li className="flex items-start">
                          <span className="text-purple-600 mr-2 mt-1">•</span>
                          <span>詳細仕様書の作成・確認</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-purple-600 mr-2 mt-1">•</span>
                          <span>システム設計・データベース設計</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-purple-600 mr-2 mt-1">•</span>
                          <span>開発・テスト（週次で進捗報告）</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-purple-600 mr-2 mt-1">•</span>
                          <span>ユーザーテスト・フィードバック反映</span>
                        </li>
                      </ul>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-purple-600 font-medium">
                          期間: プロジェクトにより変動
                        </span>
                        <span className="text-sm text-purple-600 font-medium">
                          報告: 週1回進捗共有
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ステップ4 */}
                <div className="flex items-start">
                  <div className="flex-shrink-0 mr-8">
                    <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center">
                      <span className="text-xl font-bold">4</span>
                    </div>
                    <div className="w-1 h-24 bg-orange-200 mx-auto mt-4"></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4">
                      テスト・納品・初期運用支援
                    </h3>
                    <div className="bg-orange-50 rounded-lg p-6">
                      <h4 className="font-semibold mb-3">🚀 リリース準備</h4>
                      <ul className="space-y-2 mb-4">
                        <li className="flex items-start">
                          <span className="text-orange-600 mr-2 mt-1">•</span>
                          <span>本番環境での最終テスト</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-orange-600 mr-2 mt-1">•</span>
                          <span>操作マニュアル・研修資料の作成</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-orange-600 mr-2 mt-1">•</span>
                          <span>ユーザー研修・操作説明の実施</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-orange-600 mr-2 mt-1">•</span>
                          <span>システムリリース・運用開始</span>
                        </li>
                      </ul>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-orange-600 font-medium">
                          期間: 1-2週間
                        </span>
                        <span className="text-sm text-orange-600 font-medium">
                          研修: 無料で実施
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ステップ5 */}
                <div className="flex items-start">
                  <div className="flex-shrink-0 mr-8">
                    <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center">
                      <span className="text-xl font-bold">5</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4">継続改善・保守</h3>
                    <div className="bg-teal-50 rounded-lg p-6">
                      <h4 className="font-semibold mb-3">
                        🛠️ アフターサポート
                      </h4>
                      <ul className="space-y-2 mb-4">
                        <li className="flex items-start">
                          <span className="text-teal-600 mr-2 mt-1">•</span>
                          <span>1ヶ月間の無償サポート（質問対応・小修正）</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-teal-600 mr-2 mt-1">•</span>
                          <span>利用状況の分析・改善提案</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-teal-600 mr-2 mt-1">•</span>
                          <span>機能追加・改修のご相談</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-teal-600 mr-2 mt-1">•</span>
                          <span>継続保守契約のご提案</span>
                        </li>
                      </ul>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-teal-600 font-medium">
                          期間: 1ヶ月〜
                        </span>
                        <span className="text-sm text-teal-600 font-medium">
                          レスポンス: 24時間以内
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </StaggerContainer>
            </div>
          </div>
        </section>

        {/* プロジェクト規模別の期間目安 */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <FadeInUp>
                <h2 className="text-3xl font-bold text-center mb-12">
                  プロジェクト規模別の期間目安
                </h2>
              </FadeInUp>

              <StaggerContainer className="grid md:grid-cols-3 gap-8">
                <StaggerItem>
                  <ScaleOnHover className="bg-white rounded-lg shadow-md p-6 h-full">
                    <div className="text-center mb-4">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">🚀</span>
                      </div>
                      <h3 className="text-xl font-semibold">
                        小規模プロジェクト
                      </h3>
                      <p className="text-gray-500">~30万円程度</p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">ヒアリング</span>
                        <span className="text-sm font-medium">1日</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">提案・見積</span>
                        <span className="text-sm font-medium">3日</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">開発</span>
                        <span className="text-sm font-medium">1-2週間</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">テスト・納品</span>
                        <span className="text-sm font-medium">3-5日</span>
                      </div>
                      <div className="border-t pt-3 flex justify-between font-semibold">
                        <span>合計期間</span>
                        <span className="text-green-600">3-4週間</span>
                      </div>
                    </div>
                  </ScaleOnHover>
                </StaggerItem>

                <StaggerItem>
                  <ScaleOnHover className="bg-white rounded-lg shadow-md p-6 border-2 border-blue-200 h-full">
                    <div className="text-center mb-4">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">⚖️</span>
                      </div>
                      <h3 className="text-xl font-semibold">
                        中規模プロジェクト
                      </h3>
                      <p className="text-gray-500">30万円-100万円程度</p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">ヒアリング</span>
                        <span className="text-sm font-medium">2-3日</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">提案・見積</span>
                        <span className="text-sm font-medium">1週間</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">開発</span>
                        <span className="text-sm font-medium">1-2ヶ月</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">テスト・納品</span>
                        <span className="text-sm font-medium">1-2週間</span>
                      </div>
                      <div className="border-t pt-3 flex justify-between font-semibold">
                        <span>合計期間</span>
                        <span className="text-blue-600">2-3ヶ月</span>
                      </div>
                    </div>
                    <div className="mt-4 bg-blue-50 p-3 rounded text-center">
                      <span className="text-sm text-blue-800 font-medium">
                        人気プラン
                      </span>
                    </div>
                  </ScaleOnHover>
                </StaggerItem>

                <StaggerItem>
                  <ScaleOnHover className="bg-white rounded-lg shadow-md p-6 h-full">
                    <div className="text-center mb-4">
                      <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">🏗️</span>
                      </div>
                      <h3 className="text-xl font-semibold">
                        大規模プロジェクト
                      </h3>
                      <p className="text-gray-500">100万円~程度</p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">ヒアリング</span>
                        <span className="text-sm font-medium">1週間</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">提案・見積</span>
                        <span className="text-sm font-medium">2週間</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">開発</span>
                        <span className="text-sm font-medium">3-6ヶ月</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">テスト・納品</span>
                        <span className="text-sm font-medium">2-4週間</span>
                      </div>
                      <div className="border-t pt-3 flex justify-between font-semibold">
                        <span>合計期間</span>
                        <span className="text-purple-600">4-8ヶ月</span>
                      </div>
                    </div>
                  </ScaleOnHover>
                </StaggerItem>
              </StaggerContainer>
            </div>
          </div>
        </section>

        {/* よくある質問 */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <FadeInUp>
                <h2 className="text-3xl font-bold text-center mb-12">
                  開発の流れに関するよくある質問
                </h2>
              </FadeInUp>

              <StaggerContainer className="space-y-4">
                <StaggerItem>
                  <ScaleOnHover className="bg-white rounded-lg shadow-md">
                    <details>
                      <summary className="p-6 cursor-pointer font-semibold hover:bg-gray-50">
                        途中で仕様変更はできますか？
                      </summary>
                      <div className="px-6 pb-6 text-gray-600">
                        <p>
                          はい、可能です。ただし、開発の進捗状況により追加費用や期間延長が発生する場合があります。
                          軽微な変更であれば柔軟に対応いたしますが、大幅な変更の場合は事前にお見積もりをお出しします。
                        </p>
                      </div>
                    </details>
                  </ScaleOnHover>
                </StaggerItem>

                <details className="bg-white rounded-lg shadow-md">
                  <summary className="p-6 cursor-pointer font-semibold hover:bg-gray-50">
                    開発中に進捗を確認できますか？
                  </summary>
                  <div className="px-6 pb-6 text-gray-600">
                    <p>
                      週1回の定期報告に加え、いつでもお気軽にお声がけください。開発中の画面を実際に確認いただいたり、
                      機能のデモンストレーションも随時実施いたします。透明性を大切にし、お客様と一緒に作り上げていきます。
                    </p>
                  </div>
                </details>

                <details className="bg-white rounded-lg shadow-md">
                  <summary className="p-6 cursor-pointer font-semibold hover:bg-gray-50">
                    テストはどのように行われますか？
                  </summary>
                  <div className="px-6 pb-6 text-gray-600">
                    <p>
                      機能テスト、パフォーマンステスト、セキュリティテストを段階的に実施します。
                      また、実際の利用シーンを想定したユーザーテストも行い、使いやすさを確認いたします。
                      お客様にも事前にテスト環境で動作確認をしていただけます。
                    </p>
                  </div>
                </details>

                <details className="bg-white rounded-lg shadow-md">
                  <summary className="p-6 cursor-pointer font-semibold hover:bg-gray-50">
                    データの移行はサポートしてもらえますか？
                  </summary>
                  <div className="px-6 pb-6 text-gray-600">
                    <p>
                      はい、既存システムからのデータ移行も全面的にサポートいたします。
                      Excel、CSV、データベースなど様々な形式からの移行に対応。事前にデータの整合性チェックも行い、
                      安全かつ確実に移行いたします。
                    </p>
                  </div>
                </details>

                <details className="bg-white rounded-lg shadow-md">
                  <summary className="p-6 cursor-pointer font-semibold hover:bg-gray-50">
                    運用開始後のサポートはありますか？
                  </summary>
                  <div className="px-6 pb-6 text-gray-600">
                    <p>
                      1ヶ月間の無償サポート期間を設けており、操作方法のご質問や軽微な修正に対応いたします。
                      その後も継続保守契約により、システムの安定稼働をサポート。
                      機能追加のご相談も随時承っております。
                    </p>
                  </div>
                </details>
              </StaggerContainer>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-blue-50">
          <div className="container mx-auto px-4 text-center">
            <FadeInUp>
              <h2 className="text-3xl font-bold mb-4">
                まずはお気軽にご相談ください
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <p className="text-xl text-gray-600 mb-8">
                どんな小さなプロジェクトでも、丁寧にヒアリングからサポートいたします。
              </p>
            </FadeInUp>
            <FadeInUp delay={0.4}>
              <Button>
                <Link
                  href="/contact"
                  className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors mr-4"
                >
                  無料相談を申し込む
                </Link>
              </Button>
              <Link
                href="/services"
                className="inline-block border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors"
              >
                サービス一覧を見る
              </Link>
            </FadeInUp>
          </div>
        </section>

        <Footer />
      </div>
    </PageTransition>
  );
}
