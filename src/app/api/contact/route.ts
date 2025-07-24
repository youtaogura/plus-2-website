import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, company, message } = body;

    // バリデーション
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: '必須項目が入力されていません' },
        { status: 400 }
      );
    }

    // メール送信内容
    const emailContent = `
ホームページからお問い合わせを受け付けました。

【お問い合わせ内容】
お名前: ${name}
メールアドレス: ${email}
会社名・団体名: ${company || '未入力'}

ご相談内容:
${message}

---
このメールは株式会社プラスツーシステムのお問い合わせフォームから送信されました。
    `.trim();

    // RESEND でメール送信
    const data = await resend.emails.send({
      from: process.env.RESEND_SENDER ?? '', // 実際の送信者アドレスに変更してください
      to: [process.env.CONTACT_TO ?? ''], // 実際の受信者アドレスに変更してください
      subject: `【お問い合わせ】${name}様より`,
      text: emailContent,
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('メール送信エラー:', error);
    return NextResponse.json(
      { error: 'メール送信に失敗しました' },
      { status: 500 }
    );
  }
}
