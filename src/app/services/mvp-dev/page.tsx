import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function MVPDev() {
  return (
    <div className="min-h-screen">
      <Header />
      {/* ヘッダー */}
      <section className="bg-green-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🚀</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              MVP開発・新規事業支援
            </h1>
            <p className="text-xl opacity-90">
              アイデアを素早く形に。最小構成でスピード検証
            </p>
          </div>
        </div>
      </section>

      {/* MVPとは */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold mb-8">MVPとは？</h2>
            <div className="bg-green-50 p-8 rounded-lg">
              <p className="text-lg text-gray-700 mb-4">
                <strong>MVP（Minimum Viable Product）</strong>とは、
                最小限の機能でユーザーに価値を提供できる製品のことです。
              </p>
              <p className="text-gray-600">
                完璧な製品を目指す前に、核となる機能だけを実装して市場に投入。
                実際のユーザーフィードバックを基に改善を重ねることで、
                リスクを抑えながら成功確率を高めることができます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MVPのメリット */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              MVPのメリット
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-lg text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💰</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">低コスト</h3>
                <p className="text-sm text-gray-600">
                  必要最小限の機能のみ実装するため、初期投資を大幅に削減
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">短期間</h3>
                <p className="text-sm text-gray-600">
                  1-2ヶ月で市場投入可能。競合より早くユーザーを獲得
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">データ収集</h3>
                <p className="text-sm text-gray-600">
                  実際のユーザー行動データを早期に収集し、改善に活用
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">リスク軽減</h3>
                <p className="text-sm text-gray-600">
                  大きな投資前にアイデアの有効性を検証できる
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* サービス内容 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              サービス内容
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white border-2 border-green-200 rounded-lg p-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-xl">🔍</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">アイデア検証</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• 市場調査・競合分析</li>
                  <li>• ユーザーニーズ分析</li>
                  <li>• 機能優先度の決定</li>
                  <li>• ビジネスモデル設計</li>
                </ul>
              </div>

              <div className="bg-white border-2 border-green-200 rounded-lg p-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-xl">⚡</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">高速開発</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• 最新フレームワーク活用</li>
                  <li>• 生成AI による効率化</li>
                  <li>• クラウドインフラ構築</li>
                  <li>• 継続的デプロイ</li>
                </ul>
              </div>

              <div className="bg-white border-2 border-green-200 rounded-lg p-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-xl">📈</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">成長支援</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• ユーザーフィードバック分析</li>
                  <li>• データドリブンな改善</li>
                  <li>• スケールアップ戦略</li>
                  <li>• 追加機能開発</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 開発事例 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">開発事例</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-2xl">🎓</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">
                        オンライン学習プラットフォーム
                      </h3>
                      <span className="text-gray-500">
                        教育系スタートアップ様
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    動画配信機能のみでMVPを構築。6週間でローンチし、
                    1000名の初期ユーザーを獲得。フィードバックを基に
                    チャット機能とテスト機能を追加。
                  </p>
                  <div className="bg-blue-50 p-4 rounded">
                    <p className="text-sm text-blue-800">
                      <strong>成果:</strong>{' '}
                      3ヶ月で月間アクティブユーザー5000名達成
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-2xl">🛒</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">
                        地域特化ECサイト
                      </h3>
                      <span className="text-gray-500">地方創生事業様</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    商品登録・決済機能のみのシンプルなECサイトからスタート。
                    地域の生産者と消費者を直接つなぐプラットフォームとして展開。
                  </p>
                  <div className="bg-green-50 p-4 rounded">
                    <p className="text-sm text-green-800">
                      <strong>成果:</strong> 登録生産者100名、月商500万円達成
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-2xl">💼</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">
                        業務マッチングアプリ
                      </h3>
                      <span className="text-gray-500">人材派遣業様</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    求人投稿と応募機能のみでMVPを開発。ユーザーの利用パターンを
                    分析し、チャット機能やスキルマッチング機能を段階的に追加。
                  </p>
                  <div className="bg-purple-50 p-4 rounded">
                    <p className="text-sm text-purple-800">
                      <strong>成果:</strong>{' '}
                      マッチング成功率40%向上、利用企業200社突破
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-2xl">🏠</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">
                        民泊管理システム
                      </h3>
                      <span className="text-gray-500">宿泊事業様</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    予約管理機能のみでスタート。運用しながら清掃スケジュール管理、
                    収益分析、多言語対応を追加し、包括的な管理システムに発展。
                  </p>
                  <div className="bg-yellow-50 p-4 rounded">
                    <p className="text-sm text-yellow-800">
                      <strong>成果:</strong> 管理工数50%削減、売上20%向上
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 開発フロー */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">開発の流れ</h2>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    アイデア検証・企画
                  </h3>
                  <p className="text-gray-600">
                    ビジネスアイデアの市場性を検証し、MVP に含める機能を決定。
                    ユーザーストーリーと優先順位を明確化します。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    プロトタイプ作成
                  </h3>
                  <p className="text-gray-600">
                    ワイヤーフレームとデザインモックアップを作成。
                    実際の画面イメージを確認しながら仕様を固めます。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">MVP開発</h3>
                  <p className="text-gray-600">
                    最新技術スタックで高速開発。週次でデモを実施し、
                    随時フィードバックを反映します。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">ローンチ・検証</h3>
                  <p className="text-gray-600">
                    本番環境でのリリースとユーザーテスト。データ分析ツールを設置し、
                    ユーザー行動を継続的に分析します。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">5</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">改善・スケール</h3>
                  <p className="text-gray-600">
                    ユーザーフィードバックとデータに基づいて機能改善。
                    成長段階に応じた新機能開発をサポートします。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 費用感 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">費用感</h2>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">ベーシック</h3>
                <div className="text-3xl font-bold text-green-600 mb-4">
                  30万円〜
                </div>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• 基本機能のみのMVP</li>
                  <li>• 簡単なユーザー管理</li>
                  <li>• 基本的な分析機能</li>
                  <li>• 1ヶ月サポート</li>
                </ul>
              </div>

              <div className="bg-green-600 text-white rounded-lg p-6 text-center transform scale-105">
                <h3 className="text-xl font-semibold mb-2">スタンダード</h3>
                <div className="text-3xl font-bold mb-4">50-80万円</div>
                <ul className="text-sm opacity-90 space-y-2">
                  <li>• 複数機能のMVP</li>
                  <li>• 決済機能</li>
                  <li>• 高度な分析ダッシュボード</li>
                  <li>• API連携</li>
                  <li>• 3ヶ月サポート</li>
                </ul>
                <div className="mt-4 bg-white bg-opacity-20 rounded px-3 py-1 text-sm">
                  人気プラン
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">プレミアム</h3>
                <div className="text-3xl font-bold text-green-600 mb-4">
                  100万円〜
                </div>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• フル機能MVP</li>
                  <li>• AI機能搭載</li>
                  <li>• モバイルアプリ対応</li>
                  <li>• マーケティング支援</li>
                  <li>• 6ヶ月サポート</li>
                </ul>
              </div>
            </div>

            <div className="text-center mt-8">
              <p className="text-gray-600 mb-4">
                ※費用は機能要件により変動します。まずはアイデアをお聞かせください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            あなたのアイデアを形にしませんか？
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            まずはアイデアについてお聞かせください。市場性や実現可能性を一緒に検討いたします。
          </p>
          <Link
            href="/contact"
            className="inline-block bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors mr-4"
          >
            無料相談を申し込む
          </Link>
          <Link
            href="/services"
            className="inline-block border-2 border-green-600 text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition-colors"
          >
            他のサービスを見る
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
