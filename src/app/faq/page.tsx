import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageTransition from '@/components/animations/PageTransition';
import FadeInUp from '@/components/animations/FadeInUp';
import StaggerContainer from '@/components/animations/StaggerContainer';
import StaggerItem from '@/components/animations/StaggerItem';
import ScaleOnHover from '@/components/animations/ScaleOnHover';
import Button from '@/components/animations/Button';

export default function FAQ() {
  const faqs = [
    {
      category: 'サービス全般',
      questions: [
        {
          q: '小規模なプロジェクトでも対応してもらえますか？',
          a: 'はい、小規模なプロジェクトこそ当社の得意分野です。10万円程度の予算から対応可能で、他社で断られた案件でも喜んでご相談に乗ります。一人体制だからこそ、小回りの利いた対応ができます。',
        },
        {
          q: '初回相談は本当に無料ですか？',
          a: 'はい、完全に無料です。60分のオンライン相談で、現在の課題整理から解決の方向性まで、費用は一切いただきません。相談後に無理な営業をすることもありませんので、安心してご利用ください。',
        },
        {
          q: 'どのような業界・業種に対応していますか？',
          a: '特定の業界に限定せず、幅広い業種に対応しています。製造業、小売業、サービス業、医療・介護、教育、士業など、これまで様々な分野のお客様をサポートしてきました。業界特有の要件にも柔軟に対応いたします。',
        },
        {
          q: '他の開発会社との違いは何ですか？',
          a: '①一人体制による迅速な意思決定と密なコミュニケーション、②生成AI活用による効率的かつ低コストな開発、③小規模案件への特化と手厚いサポート、④お客様の立場に立った中立的なアドバイス、これらが主な違いです。',
        },
      ],
    },
    {
      category: '費用・料金',
      questions: [
        {
          q: '開発費用はどのくらいかかりますか？',
          a: 'プロジェクトの規模により異なりますが、簡単な業務効率化ツールで10万円〜、本格的なWebアプリケーションで30万円〜が目安です。まずはご要件をお聞きして、詳細なお見積もりをお出しします。',
        },
        {
          q: '料金の支払い方法を教えてください。',
          a: '基本的には完成時の一括払いですが、大規模なプロジェクトの場合は着手時50%、完成時50%の2回払いも可能です。銀行振込でのお支払いをお願いしております。クレジットカードには対応しておりません。',
        },
        {
          q: '追加費用が発生することはありますか？',
          a: '契約時にお出ししたお見積もり以外の費用が発生することは基本的にありません。ただし、開発中にお客様からの仕様変更や大幅な機能追加があった場合は、事前にご相談の上で追加見積もりをお出しします。',
        },
        {
          q: '保守費用はかかりますか？',
          a: '納品後1ヶ月間は無償でサポートいたします。その後の保守契約は任意で、月額数千円からご提供しています。システムの規模や必要なサポートレベルに応じて料金を設定いたします。',
        },
      ],
    },
    {
      category: '開発・技術',
      questions: [
        {
          q: '開発期間はどの程度かかりますか？',
          a: 'プロジェクトの規模にもよりますが、簡単な業務効率化ツールであれば1〜2週間、本格的なWebアプリケーションでも1〜2ヶ月程度で完成します。急ぎの案件にも可能な限り対応いたします。',
        },
        {
          q: 'どのような技術を使って開発されますか？',
          a: '主にJavaScript/TypeScript、React、Next.js、Python、PHP等を使用しています。クラウドはAWSやGoogle Cloudを活用し、現代的で保守性の高いシステムを構築します。お客様の要件に最適な技術を選定いたします。',
        },
        {
          q: 'スマートフォンにも対応できますか？',
          a: 'はい、レスポンシブデザインによりPC・タブレット・スマートフォンに対応したWebアプリケーション開発が可能です。また、ネイティブアプリやハイブリッドアプリの開発にも対応しています。',
        },
        {
          q: '既存システムとの連携は可能ですか？',
          a: 'はい、既存システムとのAPI連携やデータベース連携に対応しています。Excel、CSV、各種データベースからのデータ移行も可能です。まずは現在のシステム構成をお聞かせください。',
        },
        {
          q: 'セキュリティ対策はどうなっていますか？',
          a: 'SSL/TLS暗号化、SQLインジェクション対策、CSRF対策など、基本的なセキュリティ対策は標準で実装しています。必要に応じて多要素認証やより高度なセキュリティ機能も追加できます。',
        },
      ],
    },
    {
      category: 'サポート・保守',
      questions: [
        {
          q: 'システムの使い方がわからない場合はどうすればいいですか？',
          a: '操作マニュアルの提供に加え、ユーザー研修も実施いたします。また、納品後1ヶ月間は操作方法のご質問に無償で対応いたします。メールやオンラインでのサポートが可能です。',
        },
        {
          q: 'システムにトラブルが発生した場合の対応を教えてください。',
          a: '保守契約をいただいている場合は、平日24時間以内に対応いたします。緊急度の高い障害については、可能な限り迅速に対応いたします。保守契約がない場合も、有償でサポート可能です。',
        },
        {
          q: '機能追加や改修をお願いできますか？',
          a: 'はい、システムの機能追加や改修も承っています。小さな修正から大幅な機能拡張まで対応可能です。まずはご要望をお聞かせいただき、工数とお見積もりをお出しします。',
        },
        {
          q: 'サーバーの管理もお願いできますか？',
          a: 'はい、クラウドサーバーの管理も承っています。AWS、Google Cloud等でサーバー環境を構築し、継続的な監視・保守を行います。お客様側でサーバー管理の負担をかける必要はありません。',
        },
      ],
    },
    {
      category: '契約・その他',
      questions: [
        {
          q: '契約書は交わしますか？',
          a: 'はい、開発着手前には必ず契約書を交わします。開発内容、納期、費用、責任範囲などを明確に記載し、お互いに安心して進められるよう配慮しています。',
        },
        {
          q: '秘密保持契約（NDA）は締結できますか？',
          a: 'はい、ご希望に応じて秘密保持契約を締結いたします。お客様の機密情報は厳格に管理し、第三者に開示することは一切ありません。',
        },
        {
          q: '遠方ですが対応してもらえますか？',
          a: 'はい、オンラインでのコミュニケーションを中心に全国対応しています。必要に応じて出張も可能です（交通費別途）。地理的な制約なく、質の高いサービスを提供いたします。',
        },
        {
          q: '開発中止・キャンセルは可能ですか？',
          a: '開発着手前であればキャンセル料は発生しません。開発開始後のキャンセルについては、それまでの作業工数に応じてご請求させていただく場合があります。詳細は契約書に明記いたします。',
        },
        {
          q: 'ソースコードの権利はどうなりますか？',
          a: '完成したシステムのソースコードの著作権は、お客様に帰属します。ただし、汎用的なライブラリやフレームワークの権利は除きます。権利関係については契約書で明確に定めます。',
        },
      ],
    },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        {/* ヘッダー */}
        <section className="bg-blue-600 text-white py-16">
          <div className="container mx-auto px-4">
            <FadeInUp>
              <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
                よくある質問
              </h1>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <p className="text-xl text-center opacity-90">
                お客様からよくいただくご質問にお答えします
              </p>
            </FadeInUp>
          </div>
        </section>

        {/* FAQコンテンツ */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <StaggerContainer>
                {faqs.map((category, categoryIndex) => (
                  <StaggerItem key={categoryIndex}>
                    <div className="mb-12">
                      <FadeInUp>
                        <div className="flex items-center mb-8">
                          <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-4 text-sm font-bold">
                            {categoryIndex + 1}
                          </div>
                          <h2 className="text-2xl font-bold">
                            {category.category}
                          </h2>
                        </div>
                      </FadeInUp>

                      <StaggerContainer className="space-y-4">
                        {category.questions.map((faq, faqIndex) => (
                          <StaggerItem key={faqIndex}>
                            <ScaleOnHover className="bg-white rounded-lg shadow-md">
                              <details>
                                <summary className="p-6 cursor-pointer font-semibold hover:bg-gray-50 flex items-start">
                                  <span className="text-blue-600 mr-3 mt-1 text-sm">
                                    Q.
                                  </span>
                                  <span>{faq.q}</span>
                                </summary>
                                <div className="px-6 pb-6">
                                  <div className="flex items-start">
                                    <span className="text-green-600 mr-3 mt-1 text-sm font-bold">
                                      A.
                                    </span>
                                    <p className="text-gray-700 leading-relaxed">
                                      {faq.a}
                                    </p>
                                  </div>
                                </div>
                              </details>
                            </ScaleOnHover>
                          </StaggerItem>
                        ))}
                      </StaggerContainer>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </section>

        {/* 解決しない場合のCTA */}
        <section className="py-16 bg-blue-50">
          <div className="container mx-auto px-4 text-center">
            <FadeInUp>
              <h2 className="text-3xl font-bold mb-4">
                解決しないご質問がありますか？
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <p className="text-xl text-gray-600 mb-8">
                上記で解決しないご質問やより詳しい内容については、お気軽にお問い合わせください
              </p>
            </FadeInUp>
            <FadeInUp delay={0.4}>
              <Button>
                <Link
                  href="/contact"
                  className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors mr-4"
                >
                  お問い合わせする
                </Link>
              </Button>
              <Link
                href="/"
                className="inline-block border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors"
              >
                トップページに戻る
              </Link>
            </FadeInUp>
          </div>
        </section>

        <Footer />
      </div>
    </PageTransition>
  );
}
