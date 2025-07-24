import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function EfficiencyTools() {
  return (
    <div className="min-h-screen">
      <Header />
      {/* ヘッダー */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🛠️</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              業務効率化ツール開発
            </h1>
            <p className="text-xl opacity-90">
              Excel や紙での手作業をWeb化・自動化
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
                      Excelファイルの共有・同期に時間がかかる
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">❌</span>
                    <span className="text-gray-700">
                      手入力によるミスが頻繁に発生
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">❌</span>
                    <span className="text-gray-700">
                      データの集計・分析に手間がかかる
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">❌</span>
                    <span className="text-gray-700">
                      複数人での同時編集ができない
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 p-8 rounded-lg">
                <h3 className="text-2xl font-semibold mb-6 text-green-800">
                  Web化後の改善
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✅</span>
                    <span className="text-gray-700">
                      リアルタイムでの情報共有
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✅</span>
                    <span className="text-gray-700">
                      入力チェック機能でミス防止
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✅</span>
                    <span className="text-gray-700">
                      自動集計・レポート生成
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✅</span>
                    <span className="text-gray-700">
                      どこからでもアクセス可能
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 導入事例 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">導入事例</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-2xl">🏥</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">整体院様</h3>
                    <span className="text-gray-500">予約管理システム</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  紙の予約帳からWeb予約システムに切り替え。患者様がオンラインで予約でき、
                  スタッフの予約管理業務を80%削減。
                </p>
                <div className="bg-blue-50 p-4 rounded">
                  <p className="text-sm text-blue-800">
                    <strong>効果:</strong> 予約管理時間を週10時間から2時間に短縮
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-2xl">📋</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">製造業様</h3>
                    <span className="text-gray-500">在庫管理システム</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  Excelベースの在庫管理をWebアプリ化。バーコード読み取り機能で
                  入出庫処理を自動化し、在庫の見える化を実現。
                </p>
                <div className="bg-green-50 p-4 rounded">
                  <p className="text-sm text-green-800">
                    <strong>効果:</strong>{' '}
                    在庫確認作業を90%削減、欠品リスクを大幅軽減
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-2xl">👥</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">サービス業様</h3>
                    <span className="text-gray-500">顧客管理システム</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  紛失リスクのある顧客カードをデジタル化。顧客の来店履歴や
                  購入履歴を一元管理し、パーソナライズされたサービスを提供。
                </p>
                <div className="bg-purple-50 p-4 rounded">
                  <p className="text-sm text-purple-800">
                    <strong>効果:</strong> 顧客満足度向上、リピート率20%増加
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-2xl">📊</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">小売業様</h3>
                    <span className="text-gray-500">売上管理システム</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  手書きの売上管理をデジタル化。日次・月次の売上レポートを
                  自動生成し、経営判断に必要なデータをリアルタイムで把握。
                </p>
                <div className="bg-orange-50 p-4 rounded">
                  <p className="text-sm text-orange-800">
                    <strong>効果:</strong>{' '}
                    経営分析時間を75%短縮、迅速な意思決定が可能に
                  </p>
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
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">現状ヒアリング</h3>
                  <p className="text-gray-600">
                    現在の業務フローと課題を詳しくヒアリング。Excel
                    ファイルや帳票類も確認し、
                    最適なシステム化の範囲を決定します。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    システム設計・見積提示
                  </h3>
                  <p className="text-gray-600">
                    要件に基づいて画面設計とシステム構成を作成。明確な機能仕様書と
                    費用見積もりを提示します。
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
                    最新技術と生成AIを活用して効率的に開発。週次で進捗報告を行い、
                    随時フィードバックを反映します。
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
                    システムの導入サポートと操作研修を実施。運用開始後も
                    1ヶ月間は無償でサポートいたします。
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
                <h3 className="text-xl font-semibold mb-2">ライト</h3>
                <div className="text-3xl font-bold text-blue-600 mb-4">
                  10万円〜
                </div>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• 簡単な入力フォーム</li>
                  <li>• 基本的な一覧表示</li>
                  <li>• CSV出力機能</li>
                </ul>
              </div>

              <div className="bg-blue-600 text-white rounded-lg p-6 text-center transform scale-105">
                <h3 className="text-xl font-semibold mb-2">スタンダード</h3>
                <div className="text-3xl font-bold mb-4">20-30万円</div>
                <ul className="text-sm opacity-90 space-y-2">
                  <li>• 複数画面での管理</li>
                  <li>• ユーザー権限管理</li>
                  <li>• レポート機能</li>
                  <li>• データ連携</li>
                </ul>
                <div className="mt-4 bg-white bg-opacity-20 rounded px-3 py-1 text-sm">
                  人気プラン
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">プレミアム</h3>
                <div className="text-3xl font-bold text-blue-600 mb-4">
                  40万円〜
                </div>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• 高度な検索・分析</li>
                  <li>• 外部API連携</li>
                  <li>• 自動化処理</li>
                  <li>• モバイル対応</li>
                </ul>
              </div>
            </div>

            <div className="text-center mt-8">
              <p className="text-gray-600 mb-4">
                ※費用は機能や規模により変動します。詳細はお気軽にご相談ください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            業務効率化を始めませんか？
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            まずは現在の課題をお聞かせください。最適なソリューションをご提案いたします。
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
