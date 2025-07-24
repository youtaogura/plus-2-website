import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-120 flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md mx-4">
        <div className="p-8 text-center">
          <h1 className="text-6xl font-bold text-gray-400 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            ページが存在しません
          </h2>
          <p className="text-gray-600 mb-8">
            お探しのページは見つかりませんでした。
            <br />
            URLをご確認いただくか、トップページにお戻りください。
          </p>
          <Link href="/">トップページに戻る</Link>
        </div>
      </div>
    </div>
  );
}
