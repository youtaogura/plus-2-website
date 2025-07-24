'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          {/* ロゴ */}
          <Link href="/" className="flex items-center">
            <div className="w-8 h-8 bg-violet-400 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-sm">+2</span>
            </div>
            <span className="font-bold text-xl text-gray-900">
              プラスツーシステム
            </span>
          </Link>

          {/* デスクトップナビゲーション */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/about"
              className="text-gray-700 hover:text-violet-600 transition-colors"
            >
              会社概要
            </Link>

            <Link
              href="/services"
              className="text-gray-700 hover:text-violet-600 transition-colors"
            >
              サービス
            </Link>

            {/* <Link
              href="/flow"
              className="text-gray-700 hover:text-violet-600 transition-colors"
            >
              開発の流れ
            </Link> */}

            <Link
              href="/contact"
              className="bg-violet-600 text-white px-4 py-2 rounded-lg hover:bg-violet-700 transition-colors font-medium"
            >
              お問い合わせ
            </Link>
          </nav>

          {/* モバイルメニューボタン */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* モバイルメニュー */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/about"
                className="text-gray-700 hover:text-violet-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                会社概要
              </Link>

              <Link
                href="/services"
                className="text-gray-700 hover:text-violet-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                サービス
              </Link>

              {/* <Link
                href="/flow"
                className="text-gray-700 hover:text-violet-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                開発の流れ
              </Link> */}

              <Link
                href="/faq"
                className="text-gray-700 hover:text-violet-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                よくある質問
              </Link>

              <Link
                href="/contact"
                className="bg-violet-600 text-white px-4 py-2 rounded-lg hover:bg-violet-700 transition-colors font-medium text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                お問い合わせ
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
