'use client';

import { useState } from 'react';
import FadeInUp from '@/components/animations/FadeInUp';
import Button from '@/components/animations/Button';
import Link from 'next/link';
import Image from 'next/image';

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

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        const errorData = await response.json();
        alert(`エラー: ${errorData.error}`);
      }
    } catch (error) {
      console.error('送信エラー:', error);
      alert('送信に失敗しました。しばらくしてから再度お試しください。');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section className="py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">
              お問い合わせありがとうございます
            </h1>
            <p className="text-slate-700 mb-8">
              24時間以内にご返信いたしますので、しばらくお待ちください。
            </p>
            <div className="bg-violet-50 border border-violet-200 rounded-lg p-6 mb-8 flex flex-col justify-center items-center">
              <ul className="text-sm text-slate-600 space-y-1 text-left">
                <li>• 担当者がお問い合わせ内容を確認いたします</li>
                <li>
                  •
                  内容に応じてオンラインのお打ち合わせの日程調整をご提案いたします
                </li>
              </ul>
            </div>
            <Link
              href="/"
              className="text-slate-700 px-6 py-3 hover:text-violet-700 transition-colors"
            >
              トップページに戻る
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-slate-50">
      {/* ヘッダー */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <FadeInUp delay={0.01}>
            <h1 className="text-4xl md:text-3xl font-bold text-center mb-4">
              お問い合わせ
            </h1>
          </FadeInUp>
          <FadeInUp delay={0.2}>
            <p className="text-md text-center opacity-90">
              お気軽にご相談ください。初回相談は完全無料です。
            </p>
          </FadeInUp>
        </div>
      </section>

      {/* フォームセクション */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* お問い合わせフォーム */}
              <FadeInUp delay={0.4}>
                <div>
                  <h2 className="text-xl font-bold mb-6">
                    お問い合わせ入力フォーム
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-slate-700 mb-2"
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
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:border-violet-500"
                        placeholder="山田 太郎"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-slate-700 mb-2"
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
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:border-violet-500"
                        placeholder="yamada@example.com"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block text-sm font-medium text-slate-700 mb-2"
                      >
                        会社名・団体名
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:border-violet-500"
                        placeholder="株式会社○○○"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-slate-700 mb-2"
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
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:border-violet-500"
                        placeholder="ご相談内容を簡単にご記載ください。現在の課題、実現したいこと、予算感、希望スケジュールなど、どんなことでも結構です。"
                      />
                    </div>

                    <Button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-violet-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-violet-700 hover:cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? '送信中...' : '送信する'}
                      </button>
                    </Button>
                  </form>
                </div>
              </FadeInUp>

              {/* お問い合わせ情報 */}
              <FadeInUp delay={0.6}>
                <div>
                  <h2 className="text-xl font-bold mb-6">
                    お問い合わせについて
                  </h2>

                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center mr-4 mt-1">
                        <Image
                          src="/icons/mail.svg"
                          alt="メール"
                          width={16}
                          height={16}
                          className="w-4 h-4 text-slate-600"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold">メール返信</h4>
                        <p className="text-sm text-slate-600">
                          24時間以内にご返信いたします
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center mr-4 mt-1">
                        <Image
                          src="/icons/headset.svg"
                          alt="オンライン相談"
                          width={16}
                          height={16}
                          className="w-4 h-4 text-slate-600"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold">オンライン相談</h4>
                        <p className="text-sm text-slate-600">
                          Zoom・Google Meet・Teams など
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center mr-4 mt-1">
                        <Image
                          src="/icons/lock.svg"
                          alt="機密情報保護"
                          width={16}
                          height={16}
                          className="w-4 h-4 text-slate-600"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold">機密情報保護</h4>
                        <p className="text-sm text-slate-600">
                          ご相談内容は厳格に機密情報として保護します
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 my-4">
                    60分程度のオンライン相談で、現状の課題やご予算などをお伺いし、解決の方向性までお話しいたします。
                  </p>
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
