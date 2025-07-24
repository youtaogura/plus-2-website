import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function MobileDev() {
  return (
    <div className="min-h-screen">
      <Header />
      {/* ヘッダー */}
      <section className="bg-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">📱</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              モバイルアプリ開発
            </h1>
            <p className="text-xl opacity-90">
              iOS・Android対応のモバイルアプリケーション開発
            </p>
          </div>
        </div>
      </section>

      {/* 対応範囲 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">対応範囲</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white border-2 border-purple-200 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🍎</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">iOS開発</h3>
                <p className="text-sm text-gray-600">
                  Swift・React Native による iPhone・iPad アプリ開発
                </p>
              </div>

              <div className="bg-white border-2 border-purple-200 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤖</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Android開発</h3>
                <p className="text-sm text-gray-600">
                  Kotlin・React Native による Android アプリ開発
                </p>
              </div>

              <div className="bg-white border-2 border-purple-200 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🔄</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">
                  クロスプラットフォーム
                </h3>
                <p className="text-sm text-gray-600">
                  React Native・Flutter による効率的な両OS対応
                </p>
              </div>

              <div className="bg-white border-2 border-purple-200 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🏪</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">ストア申請</h3>
                <p className="text-sm text-gray-600">
                  App Store・Google Play への申請代行サポート
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* モバイルアプリの特徴 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              モバイルアプリの特徴・メリット
            </h2>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold mb-6">
                  Webアプリとの違い
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <span className="text-purple-500 mr-3 mt-1">✓</span>
                    <div>
                      <strong>オフライン利用可能</strong>
                      <p className="text-sm text-gray-600">
                        インターネット接続がなくても基本機能を利用可能
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-purple-500 mr-3 mt-1">✓</span>
                    <div>
                      <strong>プッシュ通知</strong>
                      <p className="text-sm text-gray-600">
                        重要な情報をリアルタイムでユーザーに届ける
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-purple-500 mr-3 mt-1">✓</span>
                    <div>
                      <strong>デバイス機能活用</strong>
                      <p className="text-sm text-gray-600">
                        カメラ、GPS、センサー等のハードウェア機能を活用
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-purple-500 mr-3 mt-1">✓</span>
                    <div>
                      <strong>優れたUX</strong>
                      <p className="text-sm text-gray-600">
                        ネイティブな操作感でユーザビリティが向上
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-6">
                  ビジネスメリット
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">💰</span>
                    <div>
                      <strong>収益化チャネルの拡大</strong>
                      <p className="text-sm text-gray-600">
                        アプリ内課金、広告収益など多様な収益モデル
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">📈</span>
                    <div>
                      <strong>ユーザーエンゲージメント向上</strong>
                      <p className="text-sm text-gray-600">
                        アプリストアでの発見性とリピート利用率が向上
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">🎯</span>
                    <div>
                      <strong>データ分析の精度向上</strong>
                      <p className="text-sm text-gray-600">
                        詳細なユーザー行動データの収集・分析が可能
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">📱</span>
                    <div>
                      <strong>ブランディング効果</strong>
                      <p className="text-sm text-gray-600">
                        アプリストアでの露出によるブランド認知度向上
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 開発事例 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">開発事例</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-2xl">🏃‍♂️</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">
                        フィットネスアプリ
                      </h3>
                      <span className="text-gray-500">ヘルスケア事業様</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    歩数計測、運動記録、栄養管理機能を搭載したヘルスケアアプリ。
                    ウェアラブルデバイスとの連携により、継続的な健康管理をサポート。
                  </p>
                  <div className="bg-blue-50 p-4 rounded">
                    <p className="text-sm text-blue-800">
                      <strong>成果:</strong>{' '}
                      ダウンロード数10万件突破、継続利用率70%
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-2xl">🚚</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">配送管理アプリ</h3>
                      <span className="text-gray-500">物流業様</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    配送ドライバー向けの業務アプリ。GPS連携による最適ルート案内、
                    配送状況の
                    リアルタイム更新、電子サインによるペーパーレス化を実現。
                  </p>
                  <div className="bg-green-50 p-4 rounded">
                    <p className="text-sm text-green-800">
                      <strong>成果:</strong> 配送効率20%向上、紙の使用量90%削減
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-2xl">🎵</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">音楽学習アプリ</h3>
                      <span className="text-gray-500">教育事業様</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    楽器練習をサポートする学習アプリ。音声認識による演奏判定、
                    進捗管理、オンラインレッスン機能で効果的な練習環境を提供。
                  </p>
                  <div className="bg-purple-50 p-4 rounded">
                    <p className="text-sm text-purple-800">
                      <strong>成果:</strong> 学習継続率85%、平均練習時間2倍向上
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-2xl">🛍️</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">
                        EC・ショッピングアプリ
                      </h3>
                      <span className="text-gray-500">小売業様</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    地域密着型のショッピングアプリ。商品検索、オンライン決済、
                    店舗での受け取り予約機能により、O2O体験を実現。
                  </p>
                  <div className="bg-yellow-50 p-4 rounded">
                    <p className="text-sm text-yellow-800">
                      <strong>成果:</strong>{' '}
                      オンライン売上300%増加、顧客満足度向上
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 技術スタック */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">使用技術</h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-center">
                  ネイティブ開発
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    <span>Swift (iOS)</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                    <span>Kotlin (Android)</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                    <span>Objective-C</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                    <span>Java</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-center">
                  クロスプラットフォーム
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></span>
                    <span>React Native</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                    <span>Flutter</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                    <span>Ionic</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-gray-600 rounded-full mr-3"></span>
                    <span>Xamarin</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-center">
                  バックエンド・インフラ
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></span>
                    <span>Firebase</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mr-3"></span>
                    <span>AWS</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    <span>Google Cloud</span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-green-600 rounded-full mr-3"></span>
                    <span>Node.js API</span>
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
                <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    要件定義・UX設計
                  </h3>
                  <p className="text-gray-600">
                    アプリの目的、ターゲットユーザー、主要機能を明确化。
                    ユーザージャーニーとワイヤーフレームを作成します。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    UIデザイン・プロトタイプ
                  </h3>
                  <p className="text-gray-600">
                    ブランドに合わせたUIデザインを作成。インタラクティブな
                    プロトタイプで操作感を事前に確認できます。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    アプリ開発・テスト
                  </h3>
                  <p className="text-gray-600">
                    選定した技術スタックでアプリを開発。単体テスト、
                    統合テスト、実機テストを段階的に実施します。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    ストア申請・リリース
                  </h3>
                  <p className="text-gray-600">
                    App Store・Google Play への申請資料を作成し、審査対応。
                    承認後のリリース作業もサポートします。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">5</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">運用・改善支援</h3>
                  <p className="text-gray-600">
                    リリース後のユーザーフィードバック分析とアップデート対応。
                    継続的な機能改善をサポートします。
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
                <h3 className="text-xl font-semibold mb-2">シンプル</h3>
                <div className="text-3xl font-bold text-purple-600 mb-4">
                  50万円〜
                </div>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• 基本機能のみ</li>
                  <li>• 単一プラットフォーム</li>
                  <li>• 簡単なデザイン</li>
                  <li>• ストア申請サポート</li>
                </ul>
              </div>

              <div className="bg-purple-600 text-white rounded-lg p-6 text-center transform scale-105">
                <h3 className="text-xl font-semibold mb-2">スタンダード</h3>
                <div className="text-3xl font-bold mb-4">80-150万円</div>
                <ul className="text-sm opacity-90 space-y-2">
                  <li>• 複数機能搭載</li>
                  <li>• iOS・Android両対応</li>
                  <li>• カスタムUI</li>
                  <li>• バックエンド連携</li>
                  <li>• 3ヶ月サポート</li>
                </ul>
                <div className="mt-4 bg-white bg-opacity-20 rounded px-3 py-1 text-sm">
                  人気プラン
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">アドバンス</h3>
                <div className="text-3xl font-bold text-purple-600 mb-4">
                  200万円〜
                </div>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• 高度な機能</li>
                  <li>• AI・機械学習</li>
                  <li>• リアルタイム通信</li>
                  <li>• 大規模対応</li>
                  <li>• 6ヶ月サポート</li>
                </ul>
              </div>
            </div>

            <div className="text-center mt-8">
              <p className="text-gray-600 mb-4">
                ※費用は機能要件・デザイン要件により変動します。詳細はお気軽にご相談ください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            モバイルアプリで新しい価値を
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            アプリのアイデアや要件をお聞かせください。最適な技術・アプローチをご提案いたします。
          </p>
          <Link
            href="/contact"
            className="inline-block bg-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-purple-700 transition-colors mr-4"
          >
            無料相談を申し込む
          </Link>
          <Link
            href="/services"
            className="inline-block border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-purple-50 transition-colors"
          >
            他のサービスを見る
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
