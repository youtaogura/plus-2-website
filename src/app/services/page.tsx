import Link from 'next/link';
import FadeInUp from '@/components/animations/FadeInUp';
import StaggerContainer from '@/components/animations/StaggerContainer';
import StaggerItem from '@/components/animations/StaggerItem';
import ScaleOnHover from '@/components/animations/ScaleOnHover';
import Button from '@/components/animations/Button';
import Image from 'next/image';

export default function Services() {
  const services = [
    {
      id: 'efficiency-tools',
      icon: '/icons/cog.svg',
      title: '業務効率化ツール開発',
      subtitle: 'Excel や紙での手作業をWeb化・自動化',
      description:
        '現在の手作業やExcel管理を効率的なWebシステムに置き換え、業務の生産性を大幅に向上させます。',
      problems: [
        'Excelファイルの共有・同期に時間がかかる',
        '手入力によるミスが頻繁に発生',
        'データの集計・分析に手間がかかる',
        '複数人での同時編集ができない',
      ],
      solutions: [
        'リアルタイムでの情報共有',
        '入力チェック機能でミス防止',
        '自動集計・レポート生成',
        'どこからでもアクセス可能',
      ],
      cases: [
        {
          title: '整体院様',
          subtitle: '予約管理システム',
          result: '予約管理時間を週10時間から2時間に短縮',
        },
        {
          title: '製造業様',
          subtitle: '在庫管理システム',
          result: '在庫確認作業を90%削減、欠品リスク大幅軽減',
        },
        {
          title: 'サービス業様',
          subtitle: '顧客管理システム',
          result: '顧客満足度向上、リピート率20%増加',
        },
        {
          title: '小売業様',
          subtitle: '売上管理システム',
          result: '経営分析時間を75%短縮、迅速な意思決定が可能に',
        },
      ],
    },
    {
      id: 'mvp-dev',
      icon: '/icons/rocket.svg',
      title: 'WebシステムMVP開発',
      subtitle: 'アイデアを素早く形に。最小構成でスピード検証',
      description:
        '新規事業やサービスのアイデアを最小構成で素早く形に。市場検証を通じて成功への道筋を築きます。',
      problems: [
        '大規模な初期投資が必要',
        '市場ニーズが不透明',
        '開発期間が長く機会損失',
        'リスクの高い全機能開発',
      ],
      solutions: [
        '必要最小限の機能のみ実装するため、初期投資を大幅に削減',
        '1-2ヶ月で市場投入可能。競合より早くユーザーを獲得',
        '実際のユーザー行動データを早期に収集し、改善に活用',
        '大きな投資前にアイデアの有効性を検証できる',
      ],
      cases: [
        {
          title: 'オンライン学習プラットフォーム',
          subtitle: '',
          result: '3ヶ月で月間アクティブユーザー5000名達成',
        },
        {
          title: '地域特化ECサイト',
          subtitle: '',
          result: '登録生産者100名、月商500万円達成',
        },
        {
          title: '業務マッチングアプリ',
          subtitle: '',
          result: 'マッチング成功率40%向上、利用企業200社突破',
        },
        {
          title: '民泊管理システム',
          subtitle: '',
          result: '管理工数50%削減、売上20%向上',
        },
      ],
    },
    {
      id: 'integration-dev',
      icon: '/icons/arrow-left-right.svg',
      title: '外部サービス連携開発',
      subtitle: 'LINE、X、ChatGPTなどあらゆるサービスと連携するシステムを開発',
      description:
        'API連携により複数システム間の二重入力や手作業を削減し、データの一元管理を実現します。',
      problems: [
        '複数システムへの同じデータの手入力',
        'CSVファイルのダウンロード・アップロードの繰り返し',
        'データの同期ズレによる不整合',
        '手作業によるミスとチェック業務の負担',
      ],
      solutions: [
        'データ入力の一本化・自動同期',
        'リアルタイムでの情報更新',
        'ヒューマンエラーの大幅削減',
        '作業時間の大幅短縮',
      ],
      cases: [
        {
          title: 'オンラインショップ様',
          subtitle: 'EC-会計システム連携',
          result: '月間40時間の経理作業を4時間に短縮',
        },
        {
          title: '営業会社様',
          subtitle: 'CRM-メール配信連携',
          result: 'メール配信準備時間80%削減、開封率30%向上',
        },
        {
          title: '製造業様',
          subtitle: '複数システム統合ダッシュボード',
          result: '月次報告書作成時間70%削減、迅速な経営判断が可能に',
        },
        {
          title: '小売チェーン様',
          subtitle: 'POSレジ-在庫管理連携',
          result: '在庫管理コスト40%削減、売上機会損失を大幅減少',
        },
      ],
    },
    {
      id: 'mobile-dev',
      icon: '/icons/tablet-smartphone.svg',
      title: 'モバイルアプリ開発',
      subtitle: '完全オリジナルアプリ開発を低価格で実現',
      description:
        'iOS・Android対応のモバイルアプリケーション開発で、優れたUXとビジネス価値を提供します。',
      problems: [
        'オフライン利用できない',
        'プッシュ通知機能がない',
        'ハードウェア機能が活用できない',
        'ユーザビリティが低い',
      ],
      solutions: [
        'オフライン利用可能',
        'プッシュ通知でリアルタイム情報配信',
        'カメラ、GPS、センサー等のハードウェア機能活用',
        '優れたUXでユーザビリティ向上',
      ],
      cases: [
        {
          title: 'フィットネスアプリ',
          subtitle: '',
          result: 'ダウンロード数10万件突破、継続利用率70%',
        },
        {
          title: '配送管理アプリ',
          subtitle: '',
          result: '配送効率20%向上、紙の使用量90%削減',
        },
        {
          title: '音楽学習アプリ',
          subtitle: '',
          result: '学習継続率85%、平均練習時間2倍向上',
        },
        {
          title: 'EC・ショッピングアプリ',
          subtitle: '',
          result: 'オンライン売上300%増加、顧客満足度向上',
        },
      ],
    },
    {
      id: 'legacy-support',
      icon: '/icons/wrench.svg',
      title: '既存システム改修',
      subtitle: 'レガシーシステムの改修・アップデート',
      description:
        '古いシステムを最新技術で現代化し、セキュリティ向上とパフォーマンス改善を実現します。',
      problems: [
        'セキュリティリスク（古いシステムの脆弱性）',
        'パフォーマンス低下（処理速度の遅さ）',
        '維持コストの増大（古い技術の保守費用増加）',
        '機能制限（新しい業務要件に対応できない）',
        'モバイル非対応',
        '連携の困難',
      ],
      solutions: [
        '段階的リニューアル - 業務への影響を最小限に抑えながら機能ごとに現代化',
        'API連携による拡張 - 既存システムを活かしながら新機能を追加',
        '完全リプレース - 最新技術で全面的に再構築',
      ],
      cases: [
        {
          title: '製造業様 生産管理システム',
          subtitle: 'VB.NET → Web',
          result: '処理速度70%向上、現場作業効率30%改善',
        },
        {
          title: '医療法人様 電子カルテ',
          subtitle: 'Access → クラウド',
          result: 'データ保護レベル向上、運用コスト40%削減',
        },
        {
          title: '商社様 販売管理システム',
          subtitle: 'PHP4 → モダンPHP',
          result: '保守性大幅向上、開発効率3倍向上',
        },
        {
          title: '小売業様 POSシステム',
          subtitle: 'デスクトップ → Web',
          result: '店舗間連携強化、意思決定スピード向上',
        },
      ],
    },
    {
      id: 'idea-consulting',
      icon: '/icons/handshake.svg',
      title: 'AI活用・ITサービス導入支援',
      subtitle:
        '業務について詳しく伺った上で、「何から始めれば？」を一緒に考えます',
      description:
        'IT化戦略立案からAI活用まで、お客様の現状に最適なソリューションを一緒に考えます。',
      problems: [
        'IT化の進め方がわからない',
        'AIをビジネスに活用したい',
        '新しいビジネスアイデアの実現可能性',
        'システム選定で迷っている',
        '過去の失敗を繰り返したくない',
        '競合との差別化を図りたい',
      ],
      solutions: [
        'IT化戦略の立案',
        'AI活用のアイデア提案',
        '技術選定・比較検討',
        '費用対効果の試算',
        '市場調査・競合分析',
      ],
      cases: [
        {
          title: '製造業様 AI品質管理',
          subtitle: '',
          result: 'POC成功後、本格導入により検査精度95%達成',
        },
        {
          title: '小売業様 オンライン進出',
          subtitle: '',
          result: '6ヶ月でオンライン売上が全体の30%に成長',
        },
        {
          title: '教育事業様 個別指導スケール化',
          subtitle: '',
          result: '講師1人あたりの指導可能生徒数が2倍に向上',
        },
        {
          title: '物流業様 配送効率化',
          subtitle: '',
          result: '配送時間20%短縮、燃料費15%削減を実現',
        },
      ],
    },
  ];

  return (
    <div className="bg-slate-50">

        {/* ヘッダー */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <FadeInUp delay={0.01}>
              <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
                サービス一覧
              </h1>
            </FadeInUp>
          </div>
        </section>

        {/* サービス一覧 */}
        <section className="py-16 relative">
          <div className="container mx-auto px-4 z-1 relative">
            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <StaggerItem key={index} className="md:min-h-41">
                  <Link href={`#${service.id}`} className="block h-full">
                    <ScaleOnHover className="bg-white rounded-lg shadow-md overflow-hidden h-full relative flex flex-col hover:shadow-lg transition-shadow cursor-pointer">
                      {/* 背景SVG */}
                      <div className="absolute bottom-[-30%] right-0 opacity-8 pointer-events-none">
                        <Image
                          src={service.icon}
                          alt=""
                          width={44}
                          height={44}
                          className="w-44 h-44 text-slate-300"
                        />
                      </div>
                      <div className="p-6 relative z-10 flex-1 flex flex-col">
                        <h3 className="text-lg font-semibold mb-2">
                          {service.title}
                        </h3>
                        <p className="text-slate-600 mb-4 text-sm flex-1">
                          {service.subtitle}
                        </p>
                        <p className="text-slate-700 mb-4 text-sm">
                          {service.description}
                        </p>
                      </div>
                    </ScaleOnHover>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* 詳細セクション */}
        {services.map((service, index) => (
          <section
            key={service.id}
            id={service.id}
            className={`py-16 relative ${index % 2 === 1 ? 'bg-slate-50' : 'bg-white'}`}
          >
            <Image
              src={service.icon}
              alt={service.title}
              width={200}
              height={200}
              className={`w-180 h-180 absolute top-0 ${index % 2 === 1 ? 'left-0' : 'right-0'} text-slate-300 opacity-8`}
            />
            <div className="container mx-auto px-4 z-1 relative">
              <div className="max-w-6xl mx-auto">
                <FadeInUp delay={0.01}>
                  <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                      {service.title}
                    </h2>
                    <p className="text-xl text-slate-600">{service.subtitle}</p>
                  </div>
                </FadeInUp>

                <div className="grid lg:grid-cols-2 gap-12 mb-16">
                  <FadeInUp delay={0.2}>
                    <div className="bg-white p-8 rounded-lg shadow-md">
                      <h3 className="text-2xl font-bold mb-6 text-red-800">
                        現在の課題
                      </h3>
                      <ul className="space-y-3">
                        {service.problems.map((problem, problemIndex) => (
                          <li
                            key={problemIndex}
                            className="flex items-center text-slate-700"
                          >
                            <span className="text-red-500 mr-3">❌</span>
                            {problem}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </FadeInUp>

                  <FadeInUp delay={0.4}>
                    <div className="bg-white p-8 rounded-lg shadow-md">
                      <h3 className="text-2xl font-bold mb-6 text-green-800">
                        解決後の改善
                      </h3>
                      <ul className="space-y-3">
                        {service.solutions.map((solution, solutionIndex) => (
                          <li
                            key={solutionIndex}
                            className="flex items-start text-slate-700"
                          >
                            <span className="text-green-500 mr-3 mt-1">✓</span>
                            <span>{solution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </FadeInUp>
                </div>

                <FadeInUp delay={0.6}>
                  <div className="bg-white rounded-lg shadow-lg p-8">
                    <h3 className="text-2xl font-bold mb-8 text-center">
                      導入事例
                    </h3>
                    <div className="grid md:grid-cols-2 gap-8">
                      {service.cases.map((caseItem, caseIndex) => (
                        <div
                          key={caseIndex}
                          className="bg-violet-50 p-6 rounded-lg"
                        >
                          <h4 className="text-lg font-semibold mb-2">
                            {caseItem.title}
                          </h4>
                          {caseItem.subtitle && (
                            <p className="text-slate-600 mb-3">
                              {caseItem.subtitle}
                            </p>
                          )}
                          <p className="text-sm text-violet-800">
                            {caseItem.result}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeInUp>
              </div>
            </div>
          </section>
        ))}

    </div>
  );
}
