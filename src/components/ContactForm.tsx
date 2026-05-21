"use client";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // TODO: フォームサービス（Formspree等）のエンドポイントに差し替える
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div className="bg-white rounded-2xl p-10 text-center shadow-2xl">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">送信完了しました！</h3>
        <p className="text-gray-500 text-sm">通常2営業日以内にご連絡いたします。</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 text-left shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            お名前 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="山田 太郎"
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            会社名 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="株式会社〇〇"
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            メールアドレス <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            required
            placeholder="taro@example.com"
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">受講予定人数</label>
          <select className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white">
            <option value="">選択してください</option>
            <option value="5-10">5〜10名</option>
            <option value="11-30">11〜30名</option>
            <option value="31-50">31〜50名</option>
            <option value="51+">51名以上</option>
          </select>
        </div>
      </div>
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">ご相談内容・ご要望</label>
        <textarea
          rows={4}
          placeholder="研修の目的、業種、現在のAI活用状況など、自由にお書きください"
          className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none"
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-4 rounded-xl text-base transition-colors shadow-lg flex items-center justify-center gap-2"
      >
        {status === "sending" ? (
          <>
            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            送信中...
          </>
        ) : (
          "無料相談を申し込む"
        )}
      </button>
      <p className="text-center text-gray-400 text-xs mt-3">通常2営業日以内にご返信します</p>
    </form>
  );
}
