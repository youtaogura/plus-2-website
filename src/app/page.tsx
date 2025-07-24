import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageTransition from '@/components/animations/PageTransition';
import TypeWriter from '@/components/animations/TypeWriter';
import FadeInUp from '@/components/animations/FadeInUp';
import StaggerContainer from '@/components/animations/StaggerContainer';
import StaggerItem from '@/components/animations/StaggerItem';
import ScaleOnHover from '@/components/animations/ScaleOnHover';
import Button from '@/components/animations/Button';
import Image from 'next/image';

export default function Home() {
  const services = [
    {
      icon: '/icons/rocket.svg',
      title: 'WebシステムMVP開発',
      description:
        'アイデアを素早く形に。最小構成でシステム導入を成功に導きます',
      href: '/services/mvp-dev',
    },
    {
      icon: '/icons/cog.svg',
      title: '業務効率化ツール開発',
      description: 'Excel や紙での手作業をWeb化・自動化',
      href: '/services/efficiency-tools',
    },
    {
      icon: '/icons/arrow-left-right.svg',
      title: '外部サービス連携開発',
      description:
        'LINE、X、ChatGPTなどあらゆるサービスと連携するシステムを開発',
      href: '/services/integration-dev',
    },
    {
      icon: '/icons/tablet-smartphone.svg',
      title: 'モバイルアプリ開発',
      description: '完全オリジナルアプリ開発を低価格で実現',
      href: '/services/mobile-dev',
    },
    {
      icon: '/icons/wrench.svg',
      title: '既存システム改修',
      description: 'レガシーシステムの改修・アップデート',
      href: '/services/legacy-support',
    },
    {
      icon: '/icons/handshake.svg',
      title: 'AI活用・ITサービス導入支援',
      description:
        '業務について詳しく伺った上で、「何から始めれば？」を一緒に考えます',
      href: '/services/idea-consulting',
    },
  ];

  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        {/* ヒーローセクション */}
        <section className="relative text-white py-20 overflow-hidden bg-violet-900">
          {/* SVG背景 */}
          <div className="absolute inset-0 z-0">
            {/* 背景SVG - セクション全体に収める */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 1200 600"
              preserveAspectRatio="xMidYMid slice"
            >
              <image
                href="/top/bg-15.svg"
                // x="0"
                // y="0"
                width="1200"
                height="600"
              />
            </svg>

            {/* Computer.svg - 左下に配置 */}
            <div className="absolute bottom-[-5%] right-[-15%] md:bottom-[-30%] md:right-[5%]">
              <Image
                src="/top/Computer.svg"
                alt=""
                width={70}
                height={70}
                className="w-70 h-70 md:w-100 md:h-100"
              />
            </div>

            {/* man_with_documents.svg - Computer.svgの右側（右下）に配置 */}
            <div className="absolute bottom-[-10%] right-[5%] md:bottom-[-40%] md:right-[15%]">
              <Image
                src="/top/man_with_documents.svg"
                alt=""
                width={90}
                height={90}
                className="w-90 h-90 md:w-140 md:h-140"
              />
            </div>

            <div className="absolute inset-0">
              <div className="absolute inset-y-12 inset-x-0 bg-slate-900/80"></div>
            </div>
          </div>

          {/* コンテンツ */}
          <div className="container mx-auto px-4 text-center relative z-10">
            <TypeWriter
              text="IT導入・DX。始めるなら今です。"
              className="text-4xl md:text-6xl font-bold mb-6 block"
            />
            <FadeInUp delay={1}>
              <p className="text-xl md:text-2xl mb-4">
                生成AIを使ったスピード開発で、あなたのアイデアを素早く形に
              </p>
            </FadeInUp>
            <FadeInUp delay={1.5}>
              <p className="text-lg mb-8">
                従来よりも圧倒的に効率化されたシステム開発を低コストでご提供
              </p>
            </FadeInUp>
            <FadeInUp delay={2}>
              <Button className="inline-block border-white text-white bg-violet-600 px-8 py-4 rounded-lg font-semibold text-lg">
                <Link href="/contact">無料で相談する</Link>
              </Button>
            </FadeInUp>
          </div>
        </section>

        {/* 共感セクション（課題提示） */}
        <section className="py-16 bg-slate-50 relative overflow-hidden">
          <DecorativeBgText text="Problems" className="text-white" />

          {/* 背景画像 */}
          <div className="absolute bottom-[10%] right-[10%] md:left-[15%] pointer-events-none">
            <Image
              src="/top/Computer.svg"
              alt=""
              width={50}
              height={50}
              className="w-60 h-60 md:w-74 md:h-74 opacity-70 md:opacity-100"
            />
          </div>

          {/* man_with_documents.svg - Computer.svgの後ろ（左上） */}
          <div className="absolute bottom-[10%] right-[20%] md:left-[0%] pointer-events-none">
            <Image
              src="/top/man_with_documents.svg"
              alt=""
              width={72}
              height={72}
              className="w-80 h-80 md:w-96 md:h-96 opacity-70 md:opacity-100"
            />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="ml-0 md:ml-[40%]">
              <FadeInUp>
                <h2 className="text-3xl font-bold mb-8">
                  よくあるIT導入・DXのお悩み
                </h2>
              </FadeInUp>
              <StaggerContainer className="space-y-6">
                <StaggerItem>
                  <div className="p-4 bg-white rounded-lg shadow-sm">
                    <p className="text-slate-700 text-lg font-semibold mb-2">
                      開発会社に相談したら高額な見積もりで断念した
                    </p>
                    <p className="text-slate-600 text-sm">
                      まだまだIT導入・DXは大企業中心で、中小企業にはコスト面で課題が残ります
                    </p>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="p-4 bg-white rounded-lg shadow-sm">
                    <p className="text-slate-700 text-lg font-semibold mb-2">
                      ノーコードツールでアプリを作ろうとしたがうまくいかなかった
                    </p>
                    <p className="text-slate-600 text-sm">
                      簡単なWebサイトは作れても、業務レベルのプロダクトには専門知識が必要です
                    </p>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="p-4 bg-white rounded-lg shadow-sm">
                    <p className="text-slate-700 text-lg font-semibold mb-2">
                      自社の業務フローに合う既存のサービスが見つからない
                    </p>
                    <p className="text-slate-600 text-sm">
                      自社に必要ない機能が多すぎたり、業務フローが特殊で適用しにくいケースがよくあります
                    </p>
                  </div>
                </StaggerItem>
              </StaggerContainer>
            </div>
          </div>
        </section>

        {/* 解決アプローチ紹介 */}
        <section className="py-16 relative">
          <DecorativeBgText text="Solutions" className="text-slate-50" />
          <div className="container mx-auto px-4 z-1 relative">
            <FadeInUp>
              <h2 className="text-3xl font-bold text-center mb-12">
                私たちのアプローチ
              </h2>
            </FadeInUp>
            <StaggerContainer className="grid md:grid-cols-3 gap-8">
              <StaggerItem>
                <div className="bg-white rounded-lg shadow-md p-6 text-center h-full">
                  <div className="w-40 h-40 mx-auto mb-4">
                    <Image
                      src="/top/undraw_environment_9luj.svg"
                      alt="小規模からスタート"
                      width={40}
                      height={40}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">
                    小規模からスタート
                  </h3>
                  <p className="text-slate-600 text-sm">
                    IT導入はスモールスタートが成功の鍵
                  </p>
                  <p className="text-slate-600 text-sm">
                    従来の開発会社にはないスピード感でDXを支援
                  </p>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="bg-white rounded-lg shadow-md p-6 text-center h-full">
                  <div className="w-40 h-40 mx-auto mb-4">
                    <Image
                      src="/top/undraw_chat-with-ai_ir62.svg"
                      alt="生成AIで効率化された開発"
                      width={40}
                      height={40}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">
                    生成AIを使った高速な開発フロー
                  </h3>
                  <p className="text-slate-600 text-sm">
                    最新の生成AI技術によって従来より圧倒的に効率化されたシステム開発フロー
                    <br />
                    LINE・X・Excel・ChatGPTなどあらゆるサービスとの連携も低コストで実現
                  </p>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="bg-white rounded-lg shadow-md p-6 text-center h-full">
                  <div className="w-40 h-40 mx-auto mb-4">
                    <Image
                      src="/top/undraw_in-the-office_ma2b.svg"
                      alt="丁寧なコミュニケーション"
                      width={40}
                      height={40}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">
                    丁寧なコミュニケーション
                  </h3>
                  <p className="text-slate-600 text-sm">
                    豊富なIT開発の経験と丁寧なコミュニケーションで、業務の改善に本当に必要なものだけを開発
                  </p>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* サービス紹介カード */}
        <section className="py-16 bg-slate-50 relative">
          <DecorativeBgText text="Services" className="text-white" />
          <div className="container mx-auto px-4 z-1 relative">
            <FadeInUp>
              <h2 className="text-3xl font-bold text-center mb-12">
                サービス一覧
              </h2>
            </FadeInUp>
            <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
              {services.map((service, index) => (
                <StaggerItem key={index} className="md:min-h-41">
                  <Link href={service.href} className="block h-full">
                    <ScaleOnHover className="bg-white rounded-lg shadow-md overflow-hidden h-full relative flex flex-col hover:shadow-lg transition-shadow">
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
                          {service.description}
                        </p>
                        <div className="flex justify-end">
                          <span className="text-violet-600 font-medium">
                            詳細を見る
                          </span>
                        </div>
                      </div>
                    </ScaleOnHover>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* 想定事例ストーリー */}
        <section className="py-16 relative">
          <DecorativeBgText text="Case Studies" className="text-slate-50" />
          <div className="container mx-auto px-4 relative z-1">
            <FadeInUp>
              <h2 className="text-3xl font-bold text-center mb-12">
                ケーススタディ
              </h2>
            </FadeInUp>
            <StaggerContainer className="grid md:grid-cols-2 gap-8">
              <StaggerItem>
                <div className="bg-white rounded-lg shadow-md overflow-hidden h-full">
                  <div className="p-6">
                    <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-2xl">🏥</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">整体院様</h3>
                    <p className="text-slate-600">
                      紙の予約帳をやめてWeb予約システムに切り替え。患者様の利便性向上と予約管理の効率化を実現。
                    </p>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="bg-white rounded-lg shadow-md overflow-hidden h-full">
                  <div className="p-6">
                    <div className="w-16 h-16 bg-violet-100 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-2xl">📋</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">中小企業様</h3>
                    <p className="text-slate-600">
                      Excelベースの顧客管理をWebアプリ化。複数名での同時利用とデータの一元管理を実現。
                    </p>
                  </div>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* CTAセクション */}
        <section className="py-16 bg-slate-700 text-white relative">
          <div className="container mx-auto px-4 text-center relative z-10">
            <FadeInUp>
              <h2 className="text-3xl font-bold mb-4">
                まずはお気軽にご相談ください
              </h2>
            </FadeInUp>
            <FadeInUp delay={0.3}>
              <p className="mb-8">アイデアの実現につながるご提案をいたします</p>
            </FadeInUp>
            <FadeInUp delay={0.6}>
              <Button className="inline-block text-white bg-violet-600 px-8 py-4 rounded-lg font-semibold text-lg">
                <Link href="/contact">無料で相談する</Link>
              </Button>
            </FadeInUp>
          </div>
        </section>

        <Footer />
      </div>
    </PageTransition>
  );
}

const DecorativeBgText = ({
  text,
  className,
}: {
  text: string;
  className: string;
}) => {
  return (
    <div className="absolute top-0 left-4 flex items-center justify-center pointer-events-none">
      <span
        className={`text-[20rem] md:text-[12rem] font-bold select-none tracking-tighter leading-none ${className}`}
      >
        {text}
      </span>
    </div>
  );
};
