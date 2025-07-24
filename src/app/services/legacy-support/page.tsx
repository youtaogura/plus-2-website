import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function LegacySupport() {
  return (
    <div className="min-h-screen">
      <Header />
      {/* ヘッダー */}
      <section className="bg-orange-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🔧</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              既存システム改修
            </h1>
            <p className="text-xl opacity-90">レガシーシステムの改修・現代化</p>
          </div>
        </div>
      </section>

      {/* レガシーシステムの課題 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              こんな課題はありませんか？
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">⚠️</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-red-800">
                  セキュリティリスク
                </h3>
                <p className="text-sm text-gray-600">
                  古いシステムのセキュリティ脆弱性による情報漏洩や攻撃のリスク
                </p>
              </div>

              <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">🐌</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-orange-800">
                  パフォーマンス低下
                </h3>
                <p className="text-sm text-gray-600">
                  処理速度の遅さによる業務効率の低下と従業員のストレス
                </p>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">💸</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-yellow-800">
                  維持コストの増大
                </h3>
                <p className="text-sm text-gray-600">
                  古い技術の保守費用増加と専門人材確保の困難
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">🚫</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-blue-800">
                  機能制限
                </h3>
                <p className="text-sm text-gray-600">
                  新しい業務要件に対応できず、競争力の低下を招く
                </p>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">📱</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-purple-800">
                  モバイル非対応
                </h3>
                <p className="text-sm text-gray-600">
                  スマートフォンやタブレットからアクセスできない
                </p>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">🔌</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">
                  連携の困難
                </h3>
                <p className="text-sm text-gray-600">
                  他システムとの連携ができず、データの分散化が進む
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 改修アプローチ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              改修アプローチ
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🔄</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center">
                  段階的リニューアル
                </h3>
                <p className="text-gray-600 text-center mb-4">
                  業務への影響を最小限に抑えながら、機能ごとに段階的に現代化
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• リスクを分散して改修</li>
                  <li>• 予算を分割して投資</li>
                  <li>• 早期に効果を実感</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🔗</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center">
                  API連携による拡張
                </h3>
                <p className="text-gray-600 text-center mb-4">
                  既存システムを活かしながら、新機能をAPI経由で追加
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 既存データを保持</li>
                  <li>• 最小限の変更で拡張</li>
                  <li>• 新旧システムの併用</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🏗️</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center">
                  完全リプレース
                </h3>
                <p className="text-gray-600 text-center mb-4">
                  最新技術で全面的に再構築し、根本的な問題を解決
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 最新技術の活用</li>
                  <li>• 抜本的な改善</li>
                  <li>• 長期的な投資効果</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 改修事例 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">改修事例</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-2xl">🏭</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">
                        製造業様 生産管理システム
                      </h3>
                      <span className="text-gray-500">
                        VB.NET → Web システム
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    15年前のVB.NETで作られた生産管理システムをWebアプリ化。
                    タブレット対応により現場での利用性が大幅に向上。
                  </p>
                  <div className="bg-blue-50 p-4 rounded mb-4">
                    <h4 className="font-semibold text-blue-800 mb-2">
                      改修内容
                    </h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• データベース構造の最適化</li>
                      <li>• レスポンシブWebインターフェース</li>
                      <li>• リアルタイム在庫連携</li>
                      <li>• モバイル対応</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 p-4 rounded">
                    <p className="text-sm text-green-800">
                      <strong>成果:</strong>{' '}
                      処理速度70%向上、現場作業効率30%改善
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-2xl">🏥</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">
                        医療法人様 電子カルテ
                      </h3>
                      <span className="text-gray-500">
                        Access → クラウドシステム
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Accessベースの電子カルテシステムをクラウド化。
                    セキュリティ強化と複数拠点からのアクセスを実現。
                  </p>
                  <div className="bg-green-50 p-4 rounded mb-4">
                    <h4 className="font-semibold text-green-800 mb-2">
                      改修内容
                    </h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• クラウドインフラ移行</li>
                      <li>• セキュリティ強化</li>
                      <li>• バックアップ自動化</li>
                      <li>• ユーザー権限管理</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 p-4 rounded">
                    <p className="text-sm text-green-800">
                      <strong>成果:</strong>{' '}
                      データ保護レベル向上、運用コスト40%削減
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-2xl">📊</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">
                        商社様 販売管理システム
                      </h3>
                      <span className="text-gray-500">PHP4 → モダンPHP</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    古いPHP4で作られた販売管理システムを最新のPHP8とフレームワークで刷新。
                    API機能追加により他システムとの連携も実現。
                  </p>
                  <div className="bg-purple-50 p-4 rounded mb-4">
                    <h4 className="font-semibold text-purple-800 mb-2">
                      改修内容
                    </h4>
                    <ul className="text-sm text-purple-700 space-y-1">
                      <li>• 最新PHP8への移行</li>
                      <li>• フレームワーク導入</li>
                      <li>• REST API開発</li>
                      <li>• セキュリティ強化</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 p-4 rounded">
                    <p className="text-sm text-green-800">
                      <strong>成果:</strong> 保守性大幅向上、開発効率3倍向上
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-2xl">🏪</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">
                        小売業様 POSシステム
                      </h3>
                      <span className="text-gray-500">
                        デスクトップ → Webベース
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Windows専用のPOSシステムをWebベース化。
                    複数店舗の売上データを一元管理し、リアルタイム分析を実現。
                  </p>
                  <div className="bg-yellow-50 p-4 rounded mb-4">
                    <h4 className="font-semibold text-yellow-800 mb-2">
                      改修内容
                    </h4>
                    <ul className="text-sm text-yellow-700 space-y-1">
                      <li>• Webアプリケーション化</li>
                      <li>• 店舗間データ連携</li>
                      <li>• リアルタイム分析</li>
                      <li>• 在庫管理機能強化</li>
                    </ul>
                  </div>
                  <div className="bg-green-50 p-4 rounded">
                    <p className="text-sm text-green-800">
                      <strong>成果:</strong>{' '}
                      店舗間連携強化、意思決定スピード向上
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 改修の流れ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">改修の流れ</h2>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    現状調査・課題分析
                  </h3>
                  <p className="text-gray-600">
                    既存システムの構成、技術スタック、課題を詳しく調査。
                    改修の優先順位と最適なアプローチを提案します。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">改修計画・設計</h3>
                  <p className="text-gray-600">
                    業務への影響を最小限に抑えた改修スケジュールを策定。
                    新システムの設計とデータ移行計画を作成します。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">開発・移行</h3>
                  <p className="text-gray-600">
                    最新技術で新システムを開発し、既存データを安全に移行。
                    並行運用によりリスクを最小化します。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">テスト・研修</h3>
                  <p className="text-gray-600">
                    十分なテストでシステムの品質を確保。
                    ユーザー研修で新システムへのスムーズな移行をサポートします。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">5</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">運用開始・保守</h3>
                  <p className="text-gray-600">
                    新システムの運用開始後も継続的にサポート。
                    定期的な保守とアップデートで安定稼働を維持します。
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
              <div className="bg-white border-2 border-orange-200 rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">部分改修</h3>
                <div className="text-3xl font-bold text-orange-600 mb-4">
                  20万円〜
                </div>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• 特定機能の改善</li>
                  <li>• UI/UXの改善</li>
                  <li>• セキュリティ対策</li>
                  <li>• パフォーマンス向上</li>
                </ul>
              </div>

              <div className="bg-orange-600 text-white rounded-lg p-6 text-center transform scale-105">
                <h3 className="text-xl font-semibold mb-2">段階的改修</h3>
                <div className="text-3xl font-bold mb-4">50-100万円</div>
                <ul className="text-sm opacity-90 space-y-2">
                  <li>• 複数機能の現代化</li>
                  <li>• データベース最適化</li>
                  <li>• API連携追加</li>
                  <li>• モバイル対応</li>
                  <li>• 3ヶ月サポート</li>
                </ul>
                <div className="mt-4 bg-white bg-opacity-20 rounded px-3 py-1 text-sm">
                  人気プラン
                </div>
              </div>

              <div className="bg-white border-2 border-orange-200 rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">全面リニューアル</h3>
                <div className="text-3xl font-bold text-orange-600 mb-4">
                  150万円〜
                </div>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• 完全再構築</li>
                  <li>• 最新技術採用</li>
                  <li>• 機能拡張</li>
                  <li>• データ移行</li>
                  <li>• 6ヶ月サポート</li>
                </ul>
              </div>
            </div>

            <div className="text-center mt-8">
              <p className="text-gray-600 mb-4">
                ※費用は既存システムの規模・技術により大きく変動します。まずは現状をお聞かせください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            古いシステムでお困りではありませんか？
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            現在のシステムの課題をお聞かせください。最適な改修プランをご提案いたします。
          </p>
          <Link
            href="/contact"
            className="inline-block bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-700 transition-colors mr-4"
          >
            無料相談を申し込む
          </Link>
          <Link
            href="/services"
            className="inline-block border-2 border-orange-600 text-orange-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-50 transition-colors"
          >
            他のサービスを見る
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
