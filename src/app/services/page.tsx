import Link from 'next/link';
import FadeInUp from '@/components/animations/FadeInUp';
import StaggerContainer from '@/components/animations/StaggerContainer';
import StaggerItem from '@/components/animations/StaggerItem';
import ScaleOnHover from '@/components/animations/ScaleOnHover';
import Image from 'next/image';
import { SERVICES } from '@/data/services';

export default function Services() {
  return (
    <div className="bg-slate-50">
      {/* ヘッダー */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <FadeInUp delay={0.01}>
            <h1 className="text-4xl md:text-3xl font-bold text-center mb-4">
              サービス一覧
            </h1>
          </FadeInUp>
        </div>
      </section>

      {/* サービス一覧 */}
      <section className="mb-16 relative">
        <div className="container mx-auto px-4 z-1 relative">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
            {SERVICES.map((service, index) => (
              <StaggerItem key={index} className="md:min-h-36">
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
                      <p className="text-slate-600 text-sm flex-1">
                        {service.subtitle}
                      </p>
                      {/* <p className="text-slate-700 mb-4 text-sm">
                        {service.description}
                      </p> */}
                    </div>
                  </ScaleOnHover>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 詳細セクション */}
      {SERVICES.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`max-w-[100vw] overflow-x-hidden py-16 relative ${index % 2 === 1 ? 'bg-slate-50' : 'bg-white'}`}
        >
          <Image
            src={service.icon}
            alt={service.title}
            width={160}
            height={160}
            className={`w-64 md:w-140 h-64 md:h-140 absolute top-[6%] md:top-0 ${index % 2 === 1 ? 'left-[10%]' : 'right-[10%]'} text-slate-300 opacity-8`}
          />
          <div className="container mx-auto px-4 z-1 relative">
            <div className="max-w-6xl mx-auto">
              <FadeInUp delay={0.01}>
                <div className="text-center mb-12">
                  <h2 className="text-2xl md:text-2xl font-bold mb-4">
                    {service.title}
                  </h2>
                  <p className="text-md text-slate-600 mt-2">
                    {service.description}
                  </p>
                </div>
              </FadeInUp>

              <div className="grid lg:grid-cols-2 gap-12 mb-16">
                <FadeInUp delay={0.2}>
                  <div className="bg-white p-8 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold mb-6 text-slate-700">
                      課題
                    </h3>
                    <ul className="space-y-3">
                      {service.problems.map((problem, problemIndex) => (
                        <li
                          key={problemIndex}
                          className="flex items-center text-sm text-slate-700 border-l-red-600 border-l-4 pl-2"
                        >
                          {problem}
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeInUp>

                <FadeInUp delay={0.4}>
                  <div className="bg-white p-8 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold mb-6 text-slate-700">
                      解決
                    </h3>
                    <ul className="space-y-3">
                      {service.solutions.map((solution, solutionIndex) => (
                        <li
                          key={solutionIndex}
                          className="flex items-start text-sm text-slate-700 border-l-green-600 border-l-4 pl-2"
                        >
                          {solution}
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeInUp>
              </div>

              {/* {service.cases.length > 0 && (
                <FadeInUp delay={0.6}>
                  <div className="bg-white rounded-lg shadow-lg p-8">
                    <h3 className="text-2xl font-bold mb-8 text-center">
                      ご提案の例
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
              )} */}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
