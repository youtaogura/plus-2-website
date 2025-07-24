'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageTransition from '@/components/animations/PageTransition';
import FadeInUp from '@/components/animations/FadeInUp';
import FadeInLeft from '@/components/animations/FadeInLeft';
import FadeInRight from '@/components/animations/FadeInRight';
import StaggerContainer from '@/components/animations/StaggerContainer';
import StaggerItem from '@/components/animations/StaggerItem';
import ScaleOnHover from '@/components/animations/ScaleOnHover';
import Button from '@/components/animations/Button';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 実際のフォーム送信処理をここに実装
    // 現在はダミーの遅延処理
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  if (isSubmitted) {
    return (
      <PageTransition>
        <div className="min-h-screen">
          <Header />
          {/* 送信完了メッセージ */}
          <section className="py-32">
            <div className="container mx-auto px-4 text-center">
              <div className="max-w-2xl mx-auto">
                <FadeInUp>
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-4xl">✅</span>
                  </div>
                </FadeInUp>
                <FadeInUp delay={0.2}>
                  <h1 className="text-3xl font-bold mb-4">
                    お問い合わせありがとうございます
                  </h1>
                </FadeInUp>
                <FadeInUp delay={0.4}>
                  <p className="text-gray-600 mb-8">
                    お送りいただいたメッセージを確認いたしました。
                    <br />
                    24時間以内にご返信いたしますので、しばらくお待ちください。
                  </p>
                </FadeInUp>
                <FadeInUp delay={0.6}>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
                    <h3 className="font-semibold mb-2">次のステップ</h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• 担当者がメッセージを確認いたします</li>
                      <li>
                        • 内容に応じて詳細ご相談の日程調整をご提案いたします
                      </li>
                      <li>• 初回相談は完全無料です</li>
                    </ul>
                  </div>
                </FadeInUp>
                <FadeInUp delay={0.8}>
                  <Button>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          company: '',
                          message: '',
                        });
                      }}
                      className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors mr-4"
                    >
                      新しい問い合わせを送信
                    </button>
                  </Button>
                  <a
                    href="/"
                    className="inline-block border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    トップページに戻る
                  </a>
                </FadeInUp>
              </div>
            </div>
          </section>
          <Footer />
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen">
        <Header />
        {/* ヘッダー */}
        <section className="bg-blue-600 text-white py-16">
          <div className="container mx-auto px-4">
            <FadeInUp>
              <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
                お問い合わせ
              </h1>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <p className="text-xl text-center opacity-90">
                お気軽にご相談ください。初回相談は完全無料です。
              </p>
            </FadeInUp>
          </div>
        </section>

        {/* フォームセクション */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12">
                {/* お問い合わせフォーム */}
                <FadeInLeft>
                  <div>
                    <h2 className="text-2xl font-bold mb-6">
                      お問い合わせフォーム
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-gray-700 mb-2"
                        >
                          お名前 <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="山田 太郎"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-gray-700 mb-2"
                        >
                          メールアドレス <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="yamada@example.com"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="company"
                          className="block text-sm font-medium text-gray-700 mb-2"
                        >
                          会社名・団体名
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="株式会社○○○"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-sm font-medium text-gray-700 mb-2"
                        >
                          ご相談内容 <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={6}
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="具体的なご相談内容をお聞かせください。現在の課題、実現したいこと、予算感、希望スケジュールなど、どんなことでも結構です。"
                        />
                      </div>

                      <Button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? '送信中...' : '無料相談を申し込む'}
                        </button>
                      </Button>
                    </form>
                  </div>
                </FadeInLeft>

                {/* お問い合わせ情報 */}
                <FadeInRight>
                  <div>
                    <h2 className="text-2xl font-bold mb-6">
                      お問い合わせについて
                    </h2>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
                      <h3 className="font-semibold text-green-800 mb-3">
                        初回相談は完全無料
                      </h3>
                      <p className="text-sm text-green-700">
                        60分のオンライン相談で、現在の課題整理から解決の方向性まで、
                        費用は一切かけずにアドバイスいたします。
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 mt-1">
                          <span className="text-sm">📧</span>
                        </div>
                        <div>
                          <h4 className="font-semibold">メール返信</h4>
                          <p className="text-sm text-gray-600">
                            24時間以内にご返信いたします
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 mt-1">
                          <span className="text-sm">💻</span>
                        </div>
                        <div>
                          <h4 className="font-semibold">オンライン相談</h4>
                          <p className="text-sm text-gray-600">
                            Zoom・Google Meet・Teams など
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 mt-1">
                          <span className="text-sm">🤝</span>
                        </div>
                        <div>
                          <h4 className="font-semibold">対面相談</h4>
                          <p className="text-sm text-gray-600">
                            首都圏であれば直接お伺いも可能
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 mt-1">
                          <span className="text-sm">🔒</span>
                        </div>
                        <div>
                          <h4 className="font-semibold">秘密保持</h4>
                          <p className="text-sm text-gray-600">
                            ご相談内容は厳格に秘密を保持いたします
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 bg-gray-50 rounded-lg p-6">
                      <h3 className="font-semibold mb-3">よくあるご相談例</h3>
                      <ul className="text-sm text-gray-600 space-y-2">
                        <li>• Excelでの管理を効率化したい</li>
                        <li>• 新しいビジネスアイデアを形にしたい</li>
                        <li>• 古いシステムを現代化したい</li>
                        <li>• AIを活用して業務改善したい</li>
                        <li>• どのシステムを選べばいいかわからない</li>
                        <li>• 以前の開発で失敗したのでリベンジしたい</li>
                      </ul>
                    </div>
                  </div>
                </FadeInRight>
              </div>
            </div>
          </div>
        </section>

        {/* その他の連絡方法 */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <FadeInUp>
                <h2 className="text-3xl font-bold mb-8">その他の連絡方法</h2>
              </FadeInUp>
              <FadeInUp delay={0.2}>
                <p className="text-gray-600 mb-8">
                  フォーム以外でも、お気軽にご連絡ください
                </p>
              </FadeInUp>

              <StaggerContainer className="grid md:grid-cols-2 gap-6">
                <StaggerItem>
                  <ScaleOnHover className="bg-white rounded-lg p-6 shadow-md h-full">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">📧</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">メール</h3>
                    <p className="text-gray-600 mb-4">
                      直接メールでもご相談を承っております
                    </p>
                    <a
                      href="mailto:info@plus2system.com"
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      info@plus2system.com
                    </a>
                  </ScaleOnHover>
                </StaggerItem>

                <StaggerItem>
                  <ScaleOnHover className="bg-white rounded-lg p-6 shadow-md h-full">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl">📞</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">お電話</h3>
                    <p className="text-gray-600 mb-4">
                      緊急時やご質問がある場合はお気軽に
                    </p>
                    <p className="text-green-600 font-medium">
                      平日 9:00-18:00
                      <br />
                      ※事前にメールでご連絡いただけるとスムーズです
                    </p>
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
