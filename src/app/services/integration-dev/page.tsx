import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function IntegrationDev() {
  return (
    <div className="min-h-screen">
      <Header />
      {/* ヘッダー */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🔗</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              外部サービス連携開発
            </h1>
            <p className="text-xl opacity-90">
              API連携による二重入力・手作業の削減
            </p>
          </div>
        </div>
      </section>

      {/* 課題と解決案 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              こんな課題を解決します
            </h2>

            <div className="grid md:grid-cols-2 gap-12 mb-16">
              <div className="bg-red-50 p-8 rounded-lg">
                <h3 className="text-2xl font-semibold mb-6 text-red-800">
                  現在の課題
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">❌</span>
                    <span className="text-gray-700">
                      複数システムへの同じデータの手入力
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">❌</span>
                    <span className="text-gray-700">
                      CSVファイルのダウンロード・アップロードの繰り返し
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">❌</span>
                    <span className="text-gray-700">
                      データの同期ズレによる不整合
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">❌</span>
                    <span className="text-gray-700">
                      手作業によるミスとチェック業務の負担
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 p-8 rounded-lg">
                <h3 className="text-2xl font-semibold mb-6 text-green-800">
                  API連携後の改善
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✅</span>
                    <span className="text-gray-700">
                      データ入力の一本化・自動同期
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✅</span>
                    <span className="text-gray-700">
                      リアルタイムでの情報更新
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✅</span>
                    <span className="text-gray-700">
                      ヒューマンエラーの大幅削減
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✅</span>
                    <span className="text-gray-700">作業時間の大幅短縮</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 連携可能なサービス */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              連携可能なサービス（一例）
            </h2>

            <div className="grid md:grid-cols-4 gap-6 mb-12">
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💰</span>
                </div>
                <h3 className="font-semibold mb-2">会計システム</h3>
                <p className="text-sm text-gray-600">
                  freee、マネーフォワード、弥生会計
                </p>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">👥</span>
                </div>
                <h3 className="font-semibold mb-2">CRM・SFA</h3>
                <p className="text-sm text-gray-600">
                  Salesforce、kintone、HubSpot
                </p>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🛍️</span>
                </div>
                <h3 className="font-semibold mb-2">ECサイト</h3>
                <p className="text-sm text-gray-600">Shopify、楽天、Amazon</p>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <h3 className="font-semibold mb-2">BI・分析</h3>
                <p className="text-sm text-gray-600">
                  Tableau、Power BI、Google Analytics
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="w-16 h-16 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📧</span>
                </div>
                <h3 className="font-semibold mb-2">メール配信</h3>
                <p className="text-sm text-gray-600">
                  Mailchimp、SendGrid、配配メール
                </p>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="w-16 h-16 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💳</span>
                </div>
                <h3 className="font-semibold mb-2">決済サービス</h3>
                <p className="text-sm text-gray-600">Stripe、PayPal、Square</p>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="w-16 h-16 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📱</span>
                </div>
                <h3 className="font-semibold mb-2">SNS・広告</h3>
                <p className="text-sm text-gray-600">
                  Facebook、Twitter、Google Ads
                </p>
              </div>

              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="w-16 h-16 bg-teal-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">☁️</span>
                </div>
                <h3 className="font-semibold mb-2">クラウドサービス</h3>
                <p className="text-sm text-gray-600">
                  Google Workspace、Microsoft 365
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 導入事例 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">導入事例</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-2xl">🛍️</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">
                      オンラインショップ様
                    </h3>
                    <span className="text-gray-500">EC-会計システム連携</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  Shopifyの売上データを会計ソフトに自動連携。手作業での売上入力を完全自動化し、
                  月末の経理業務時間を90%削減。
                </p>
                <div className="bg-blue-50 p-4 rounded">
                  <p className="text-sm text-blue-800">
                    <strong>効果:</strong> 月間40時間の経理作業を4時間に短縮
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-2xl">👥</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">営業会社様</h3>
                    <span className="text-gray-500">CRM-メール配信連携</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  CRMの顧客データをもとにセグメント別の自動メール配信を実現。
                  手動でのメール配信リスト作成から解放。
                </p>
                <div className="bg-green-50 p-4 rounded">
                  <p className="text-sm text-green-800">
                    <strong>効果:</strong>{' '}
                    メール配信準備時間を80%削減、開封率30%向上
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-2xl">📊</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">製造業様</h3>
                    <span className="text-gray-500">
                      複数システム統合ダッシュボード
                    </span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  販売管理、生産管理、会計システムのデータを統合し、
                  リアルタイムダッシュボードで経営状況を一元把握。
                </p>
                <div className="bg-purple-50 p-4 rounded">
                  <p className="text-sm text-purple-800">
                    <strong>効果:</strong>{' '}
                    月次報告書作成時間を70%削減、迅速な経営判断が可能に
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-2xl">🏪</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">小売チェーン様</h3>
                    <span className="text-gray-500">POSレジ-在庫管理連携</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  複数店舗のPOSレジデータを統合し、リアルタイム在庫管理システムを構築。
                  欠品・過剰在庫を防止し、適正在庫を実現。
                </p>
                <div className="bg-orange-50 p-4 rounded">
                  <p className="text-sm text-orange-800">
                    <strong>効果:</strong>{' '}
                    在庫管理コストを40%削減、売上機会損失を大幅減少
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 開発フロー */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">開発の流れ</h2>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    現状システム調査
                  </h3>
                  <p className="text-gray-600">
                    現在利用中のシステムのAPI仕様や連携可能性を調査。
                    データフロー図を作成し、最適な連携方法を検討します。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    連携設計・見積提示
                  </h3>
                  <p className="text-gray-600">
                    データマッピングと処理フローを設計。セキュリティやエラーハンドリングも含めた
                    詳細設計書と費用見積もりを提示します。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">開発・テスト</h3>
                  <p className="text-gray-600">
                    API連携システムを開発し、本番環境と同等のテスト環境で動作確認。
                    データの整合性チェックも徹底的に実施します。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">導入・運用開始</h3>
                  <p className="text-gray-600">
                    段階的にシステム移行を実施。監視体制を整え、
                    運用開始後も継続的なサポートを提供します。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 費用感 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">費用感</h2>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-6 text-center border">
                <h3 className="text-xl font-semibold mb-2">シンプル連携</h3>
                <div className="text-3xl font-bold text-blue-600 mb-4">
                  15万円〜
                </div>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• 2システム間の基本連携</li>
                  <li>• 単方向データ同期</li>
                  <li>• 基本的なエラーハンドリング</li>
                </ul>
              </div>

              <div className="bg-blue-600 text-white rounded-lg p-6 text-center transform scale-105">
                <h3 className="text-xl font-semibold mb-2">スタンダード連携</h3>
                <div className="text-3xl font-bold mb-4">30-50万円</div>
                <ul className="text-sm opacity-90 space-y-2">
                  <li>• 複数システム連携</li>
                  <li>• 双方向データ同期</li>
                  <li>• カスタム変換処理</li>
                  <li>• 詳細ログ・監視機能</li>
                </ul>
                <div className="mt-4 bg-white bg-opacity-20 rounded px-3 py-1 text-sm">
                  人気プラン
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center border">
                <h3 className="text-xl font-semibold mb-2">
                  エンタープライズ連携
                </h3>
                <div className="text-3xl font-bold text-blue-600 mb-4">
                  80万円〜
                </div>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• 大規模データ処理</li>
                  <li>• 高可用性設計</li>
                  <li>• カスタムダッシュボード</li>
                  <li>• 24時間監視体制</li>
                </ul>
              </div>
            </div>

            <div className="text-center mt-8">
              <p className="text-gray-600 mb-4">
                ※連携するシステムの複雑さや処理量により費用は変動します。詳細はお気軽にご相談ください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            システム連携で業務を効率化しませんか？
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            現在お使いのシステムを活かしながら、作業負荷を大幅に削減できます。
          </p>
          <Link
            href="/contact"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors mr-4"
          >
            無料相談を申し込む
          </Link>
          <Link
            href="/services"
            className="inline-block border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors"
          >
            他のサービスを見る
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
