import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function IdeaConsulting() {
  return (
    <div className="min-h-screen">
      <Header />
      {/* ヘッダー */}
      <section className="bg-yellow-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🤝</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              AI・新規アイデア相談
            </h1>
            <p className="text-xl opacity-90">
              「何から始めれば？」を一緒に考えます
            </p>
          </div>
        </div>
      </section>

      {/* サービスの特徴 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              このようなお悩みにお応えします
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💭</span>
                </div>
                <h3 className="text-lg font-semibold mb-3">
                  IT化の進め方がわからない
                </h3>
                <p className="text-sm text-gray-600">
                  何から始めればいいか、どんな技術を使えばいいかわからない方に最適なスタートポイントをご提案
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤖</span>
                </div>
                <h3 className="text-lg font-semibold mb-3">
                  AIをビジネスに活用したい
                </h3>
                <p className="text-sm text-gray-600">
                  生成AI、機械学習、データ分析など、AI技術をどう業務に取り入れるかを具体的に検討
                </p>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💡</span>
                </div>
                <h3 className="text-lg font-semibold mb-3">
                  新しいビジネスアイデア
                </h3>
                <p className="text-sm text-gray-600">
                  アイデアはあるけど実現可能性や市場性がわからない。技術的な実現方法を知りたい
                </p>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🔧</span>
                </div>
                <h3 className="text-lg font-semibold mb-3">
                  システム選定で迷っている
                </h3>
                <p className="text-sm text-gray-600">
                  既製品を使うか開発するか、どの技術を選ぶか、費用対効果の判断にお悩みの方
                </p>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⚠️</span>
                </div>
                <h3 className="text-lg font-semibold mb-3">
                  過去の失敗を繰り返したくない
                </h3>
                <p className="text-sm text-gray-600">
                  以前のシステム導入で失敗した経験があり、今度は確実に成功させたい方
                </p>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📈</span>
                </div>
                <h3 className="text-lg font-semibold mb-3">
                  競合との差別化を図りたい
                </h3>
                <p className="text-sm text-gray-600">
                  IT技術を使って競合他社との違いを作り出し、新しい価値提供を実現したい方
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 相談内容・サポート体制 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-8">相談内容</h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-sm">🎯</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">IT化戦略の立案</h3>
                      <p className="text-sm text-gray-600">
                        現在の業務課題を分析し、最適なIT化の進め方をロードマップとして提示
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-sm">🤖</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">
                        AI活用のアイデア提案
                      </h3>
                      <p className="text-sm text-gray-600">
                        ChatGPT、画像生成AI、データ分析AIなど、業務に適したAI技術の活用方法
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-sm">⚖️</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">技術選定・比較検討</h3>
                      <p className="text-sm text-gray-600">
                        既製品 vs 開発、クラウド vs
                        オンプレミスなど、最適な選択肢をアドバイス
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-sm">💰</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">費用対効果の試算</h3>
                      <p className="text-sm text-gray-600">
                        投資額に対する期待効果を定量的に試算し、意思決定をサポート
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-sm">🔍</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">市場調査・競合分析</h3>
                      <p className="text-sm text-gray-600">
                        新規事業アイデアの市場性や競合状況を調査・分析
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-8">サポート体制</h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-sm">🆓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">初回相談完全無料</h3>
                      <p className="text-sm text-gray-600">
                        60分の初回相談で現状の課題整理と方向性をアドバイス（費用は一切かかりません）
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-sm">📞</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">継続サポート可能</h3>
                      <p className="text-sm text-gray-600">
                        月1回の定期相談から、プロジェクト単位での伴走支援まで柔軟に対応
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-sm">🏗️</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">実装まで一貫対応</h3>
                      <p className="text-sm text-gray-600">
                        相談だけでなく、実際のシステム開発まで一貫してサポート可能
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-sm">⚡</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">迅速なレスポンス</h3>
                      <p className="text-sm text-gray-600">
                        メール・チャットでのご質問には24時間以内に回答いたします
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-1">
                      <span className="text-sm">🤝</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">
                        中立的な立場でアドバイス
                      </h3>
                      <p className="text-sm text-gray-600">
                        特定ベンダーに偏らない、お客様の立場に立った最適な提案
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 相談事例 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">相談事例</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-2xl">🏢</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">製造業様</h3>
                    <span className="text-gray-500">
                      AI による品質管理自動化
                    </span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  <strong>相談内容:</strong>{' '}
                  製品の外観検査を人の目に頼っているが、
                  検査員不足と品質のばらつきが課題。AIで自動化したい。
                </p>
                <p className="text-gray-600 mb-4">
                  <strong>提案内容:</strong>{' '}
                  画像認識AIを活用した品質管理システムの段階的導入プランを提案。
                  まずは特定製品でのPOC実施から開始。
                </p>
                <div className="bg-blue-50 p-4 rounded">
                  <p className="text-sm text-blue-800">
                    <strong>成果:</strong>{' '}
                    POC成功後、本格導入により検査精度95%達成
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-2xl">🏪</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">小売業様</h3>
                    <span className="text-gray-500">オンライン進出戦略</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  <strong>相談内容:</strong>{' '}
                  実店舗のみの運営だが、コロナ禍でオンライン販売を始めたい。
                  何から手をつければいいかわからない。
                </p>
                <p className="text-gray-600 mb-4">
                  <strong>提案内容:</strong>{' '}
                  既存ECプラットフォーム活用から独自ECサイト構築まで、
                  段階的なデジタル化戦略を提案。
                </p>
                <div className="bg-green-50 p-4 rounded">
                  <p className="text-sm text-green-800">
                    <strong>成果:</strong>{' '}
                    6ヶ月でオンライン売上が全体の30%に成長
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-2xl">🎓</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">教育事業様</h3>
                    <span className="text-gray-500">個別指導のスケール化</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  <strong>相談内容:</strong>{' '}
                  個別指導塾を運営しているが、講師不足で生徒を増やせない。
                  AIを使って効率化できないか。
                </p>
                <p className="text-gray-600 mb-4">
                  <strong>提案内容:</strong>{' '}
                  AI学習アシスタントと講師支援システムを組み合わせた
                  「ハイブリッド指導システム」を提案。
                </p>
                <div className="bg-purple-50 p-4 rounded">
                  <p className="text-sm text-purple-800">
                    <strong>成果:</strong>{' '}
                    講師1人あたりの指導可能生徒数が2倍に向上
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-2xl">🚚</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">物流業様</h3>
                    <span className="text-gray-500">配送効率化システム</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  <strong>相談内容:</strong>{' '}
                  配送ルートの最適化が手作業で非効率。
                  運転手の経験に依存している現状を改善したい。
                </p>
                <p className="text-gray-600 mb-4">
                  <strong>提案内容:</strong> AI搭載のルート最適化システムと、
                  リアルタイム交通情報連携によるダイナミック配送計画を提案。
                </p>
                <div className="bg-yellow-50 p-4 rounded">
                  <p className="text-sm text-yellow-800">
                    <strong>成果:</strong> 配送時間20%短縮、燃料費15%削減を実現
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 相談の流れ */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">相談の流れ</h2>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-yellow-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    お問い合わせ・日程調整
                  </h3>
                  <p className="text-gray-600">
                    フォームまたはメールでお気軽にご連絡ください。
                    オンライン・対面どちらでも対応可能です。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-yellow-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    初回相談（60分・無料）
                  </h3>
                  <p className="text-gray-600">
                    現在の課題や実現したいことを詳しくお聞きし、
                    方向性と優先順位をアドバイスいたします。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-yellow-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    提案書作成（必要に応じて）
                  </h3>
                  <p className="text-gray-600">
                    具体的な解決策や実装プランが必要な場合は、
                    詳細提案書を作成いたします。
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-yellow-600 text-white rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                  <span className="font-bold">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    継続サポート・実装支援
                  </h3>
                  <p className="text-gray-600">
                    定期相談による継続サポートや、実際のシステム開発まで、
                    ご要望に応じて対応いたします。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 料金体系 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">料金体系</h2>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-green-600 text-white rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">初回相談</h3>
                <div className="text-3xl font-bold mb-4">無料</div>
                <ul className="text-sm opacity-90 space-y-2">
                  <li>• 60分のオンライン相談</li>
                  <li>• 課題整理・方向性提示</li>
                  <li>• 簡単なアドバイス</li>
                  <li>• 次のステップ提案</li>
                </ul>
                <div className="mt-4 bg-white bg-opacity-20 rounded px-3 py-1 text-sm">
                  完全無料
                </div>
              </div>

              <div className="bg-white border-2 border-yellow-400 rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">詳細コンサル</h3>
                <div className="text-3xl font-bold text-yellow-600 mb-4">
                  5万円〜
                </div>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• 詳細な現状分析</li>
                  <li>• 解決策の提案書作成</li>
                  <li>• 実装計画・見積書</li>
                  <li>• 1ヶ月フォローアップ</li>
                </ul>
              </div>

              <div className="bg-white border-2 border-yellow-400 rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">継続サポート</h3>
                <div className="text-3xl font-bold text-yellow-600 mb-4">
                  3万円/月〜
                </div>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• 月2回のオンライン相談</li>
                  <li>• メール・チャット無制限</li>
                  <li>• プロジェクト進捗管理</li>
                  <li>• 技術トレンド情報提供</li>
                </ul>
              </div>
            </div>

            <div className="text-center mt-8">
              <p className="text-gray-600 mb-4">
                ※料金は相談内容・期間により調整いたします。まずは無料相談をお試しください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-yellow-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            まずは気軽にご相談ください
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            どんな小さな疑問でも構いません。IT化の第一歩を一緒に考えましょう。
          </p>
          <Link
            href="/contact"
            className="inline-block bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-700 transition-colors mr-4"
          >
            無料相談を申し込む
          </Link>
          <Link
            href="/services"
            className="inline-block border-2 border-yellow-600 text-yellow-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-50 transition-colors"
          >
            他のサービスを見る
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
