import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageTransition from '@/components/animations/PageTransition';
import FadeInUp from '@/components/animations/FadeInUp';
import FadeInLeft from '@/components/animations/FadeInLeft';
import FadeInRight from '@/components/animations/FadeInRight';
import StaggerContainer from '@/components/animations/StaggerContainer';
import StaggerItem from '@/components/animations/StaggerItem';
import ScaleOnHover from '@/components/animations/ScaleOnHover';

export default function About() {
  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        {/* ヘッダー */}
        <section className="bg-blue-600 text-white py-16">
          <div className="container mx-auto px-4">
            <FadeInUp>
              <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
                会社概要
              </h1>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <p className="text-xl text-center opacity-90">
                ひとつの仕事で"２"の成果を
              </p>
            </FadeInUp>
          </div>
        </section>

        {/* 会社概要 */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <FadeInUp>
                <h2 className="text-3xl font-bold mb-8 text-center">
                  株式会社プラスツーシステムについて
                </h2>
              </FadeInUp>

              <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                <FadeInLeft>
                  <div>
                    <h3 className="text-2xl font-semibold mb-4">企業理念</h3>
                    <p className="text-lg text-gray-700 mb-6">
                      「ひとつの仕事で"２"の成果を」
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      当社は、従来のシステム開発の常識を覆し、小さな投資で大きな効果を生み出すことを使命としています。
                      生成AIなどの最新技術を駆使することで、これまで諦めていたIT化を現実のものにします。
                    </p>
                  </div>
                </FadeInLeft>
                <FadeInRight>
                  <div className="bg-blue-50 p-8 rounded-lg">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-3xl">🎯</span>
                      </div>
                      <h4 className="text-xl font-semibold mb-3">ミッション</h4>
                      <p className="text-gray-600">
                        中小企業・個人事業主の皆様に、手の届くIT化を提供し、業務効率化と成長を支援する
                      </p>
                    </div>
                  </div>
                </FadeInRight>
              </div>

              <FadeInUp>
                <div className="bg-gray-50 p-8 rounded-lg mb-16">
                  <h3 className="text-2xl font-semibold mb-6 text-center">
                    私たちの特徴
                  </h3>
                  <StaggerContainer className="grid md:grid-cols-3 gap-8">
                    <StaggerItem>
                      <ScaleOnHover className="text-center">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <span className="text-2xl">⚡</span>
                        </div>
                        <h4 className="font-semibold mb-2">スピード重視</h4>
                        <p className="text-sm text-gray-600">
                          一人体制だからこそ実現できる迅速な意思決定と開発スピード
                        </p>
                      </ScaleOnHover>
                    </StaggerItem>
                    <StaggerItem>
                      <ScaleOnHover className="text-center">
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <span className="text-2xl">🤖</span>
                        </div>
                        <h4 className="font-semibold mb-2">AI活用</h4>
                        <p className="text-sm text-gray-600">
                          生成AI技術を積極的に活用し、開発コストを大幅に削減
                        </p>
                      </ScaleOnHover>
                    </StaggerItem>
                    <StaggerItem>
                      <ScaleOnHover className="text-center">
                        <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <span className="text-2xl">🤝</span>
                        </div>
                        <h4 className="font-semibold mb-2">
                          密なコミュニケーション
                        </h4>
                        <p className="text-sm text-gray-600">
                          お客様との距離が近く、ニーズに合わせた柔軟な対応
                        </p>
                      </ScaleOnHover>
                    </StaggerItem>
                  </StaggerContainer>
                </div>
              </FadeInUp>
            </div>
          </div>
        </section>

        {/* 代表プロフィール */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <FadeInUp>
                <h2 className="text-3xl font-bold mb-12 text-center">
                  代表メッセージ
                </h2>
              </FadeInUp>

              <FadeInUp delay={0.2}>
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="md:flex">
                    <FadeInLeft className="md:w-1/3 bg-blue-600 p-8 text-white text-center">
                      <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-4xl text-blue-600">👨‍💼</span>
                      </div>
                      <h3 className="text-xl font-semibold mb-2">代表取締役</h3>
                      <p className="text-blue-100">フルスタックエンジニア</p>
                    </FadeInLeft>

                    <FadeInRight className="md:w-2/3 p-8">
                      <h4 className="text-2xl font-semibold mb-4">
                        まず形にして、そこから改善する
                      </h4>

                      <div className="space-y-4 text-gray-700">
                        <p>
                          私は長年、Web・モバイル・業務システムの開発に携わってきましたが、
                          多くの中小企業や個人事業主の方々が「システム化したいけれど、
                          どこに頼めばいいかわからない」「予算が限られている」といった理由で
                          IT化を諦めているのを目の当たりにしてきました。
                        </p>

                        <p>
                          そこで当社では、
                          <strong>「完璧を目指すより、まず形にする」</strong>
                          というアプローチを大切にしています。最小限の機能から始めて、
                          実際に使っていただきながら改善を重ねる。
                          このやり方なら、リスクを抑えながら確実に成果を出すことができます。
                        </p>

                        <p>
                          また、生成AIをはじめとする最新技術を積極的に活用することで、
                          従来では考えられなかった低コスト・短納期での開発を実現。
                          <strong>コミュニケーションとスピード</strong>
                          を何より重視し、
                          お客様の「ちょっと困った」を素早く解決いたします。
                        </p>

                        <blockquote className="border-l-4 border-blue-600 pl-4 italic text-gray-600 mt-6">
                          「小さく始めて、大きな成果へ。」
                          <br />
                          皆様のIT化を全力でサポートいたします。
                        </blockquote>
                      </div>
                    </FadeInRight>
                  </div>
                </div>
              </FadeInUp>
            </div>
          </div>
        </section>

        {/* 会社情報 */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <FadeInUp>
                <h2 className="text-3xl font-bold mb-12 text-center">
                  会社情報
                </h2>
              </FadeInUp>

              <StaggerContainer className="grid md:grid-cols-2 gap-8">
                <StaggerItem>
                  <ScaleOnHover className="bg-white border border-gray-200 rounded-lg p-6 h-full">
                    <h3 className="text-xl font-semibold mb-4">基本情報</h3>
                    <dl className="space-y-3">
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          会社名
                        </dt>
                        <dd className="text-gray-900">
                          株式会社プラスツーシステム
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          事業内容
                        </dt>
                        <dd className="text-gray-900">
                          Webシステム開発
                          <br />
                          モバイルアプリ開発
                          <br />
                          業務効率化支援
                          <br />
                          ITコンサルティング
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          対応技術
                        </dt>
                        <dd className="text-gray-900">
                          JavaScript/TypeScript, React, Next.js
                          <br />
                          Python, PHP
                          <br />
                          AWS, Google Cloud
                          <br />
                          モバイルアプリ（React Native等）
                        </dd>
                      </div>
                    </dl>
                  </ScaleOnHover>
                </StaggerItem>

                <StaggerItem>
                  <ScaleOnHover className="bg-white border border-gray-200 rounded-lg p-6 h-full">
                    <h3 className="text-xl font-semibold mb-4">
                      お客様へのお約束
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span className="text-gray-700">
                          初回相談は完全無料
                        </span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span className="text-gray-700">
                          小規模プロジェクトも大歓迎
                        </span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span className="text-gray-700">
                          分かりやすい料金体系
                        </span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span className="text-gray-700">
                          迅速なレスポンス（24時間以内返信）
                        </span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span className="text-gray-700">
                          アフターサポートも充実
                        </span>
                      </li>
                    </ul>
                  </ScaleOnHover>
                </StaggerItem>
              </StaggerContainer>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </PageTransition>
  );
}
