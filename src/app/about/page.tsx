import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageTransition from '@/components/animations/PageTransition';
import FadeInUp from '@/components/animations/FadeInUp';
import StaggerContainer from '@/components/animations/StaggerContainer';
import StaggerItem from '@/components/animations/StaggerItem';

export default function About() {
  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        {/* 会社情報 */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <FadeInUp delay={0.01}>
                <h2 className="text-3xl font-bold mb-12 text-center">
                  会社情報
                </h2>
              </FadeInUp>

              <StaggerContainer>
                <StaggerItem>
                  <div className="bg-white border border-gray-200 rounded-lg p-6 h-full">
                    <dl className="space-y-3">
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          会社名
                        </dt>
                        <dd className="text-gray-900 mt-1">
                          株式会社プラスツーシステム
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          所在地
                        </dt>
                        <dd className="text-gray-900 mt-1">
                          大阪府大阪市北区梅田一丁目2番2号 大阪駅前第2ビル12-12
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          設立
                        </dt>
                        <dd className="text-gray-900 mt-1">2025年7月</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-medium text-gray-500">
                          事業内容
                        </dt>
                        <dd className="text-gray-900 mt-1">
                          Webシステム・モバイルアプリ開発
                          <br />
                          AI活用支援
                          <br />
                          業務効率化支援
                          <br />
                          ITコンサルティング
                        </dd>
                      </div>
                    </dl>
                  </div>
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
