export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* ナビゲーション */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
              <span className="text-white text-sm font-bold">AI</span>
            </div>
            <span className="font-bold text-gray-900 text-lg">AI研修プログラム</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">特徴</a>
            <a href="#curriculum" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">カリキュラム</a>
            <a href="#target" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">対象者</a>
            <a href="#faq" className="text-gray-600 hover:text-blue-600 text-sm font-medium transition-colors">FAQ</a>
          </nav>
          <a
            href="#contact"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors shadow-sm"
          >
            無料相談する
          </a>
        </div>
      </header>

      <main>
        {/* ヒーローセクション */}
        <section className="pt-24 pb-20 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-20" style={{backgroundImage: "radial-gradient(circle at 20% 50%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #6366f1 0%, transparent 50%)"}} />
          <div className="max-w-6xl mx-auto px-6 relative">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-1.5 mb-6">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-blue-200 text-sm font-medium">2024年最新カリキュラム対応</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6">
                AI時代に勝ち残る<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  実践AIスキル
                </span>を<br />
                組織全体へ
              </h1>
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl">
                ChatGPT・Copilot・生成AIを業務で使いこなす。<br />
                座学ではなく<strong className="text-white">実務直結の演習</strong>で、現場がすぐ動き出す企業向けAI研修。
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-400 text-white font-bold px-8 py-4 rounded-full text-lg transition-all shadow-lg hover:shadow-blue-500/40 hover:-translate-y-0.5"
                >
                  無料で相談する
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
                <a
                  href="#curriculum"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all"
                >
                  カリキュラムを見る
                </a>
              </div>
              <div className="mt-12 flex flex-wrap gap-8 text-slate-300">
                {[
                  { num: "500+", label: "導入企業数" },
                  { num: "12,000+", label: "受講者数" },
                  { num: "98%", label: "満足度" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-3xl font-extrabold text-white">{stat.num}</div>
                    <div className="text-sm mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 課題セクション */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-center text-gray-500 font-medium mb-8">このようなお悩みはありませんか？</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                "AIを導入したいが、社員がついてこない",
                "ChatGPTを使っているが業務改善につながらない",
                "AIリテラシーに社員間で大きな差がある",
                "研修を実施しても現場で活用されない",
                "どのAIツールを使えばいいか分からない",
                "AI活用の成功事例を社内で作れていない",
              ].map((issue) => (
                <div key={issue} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <span className="text-red-500 mt-0.5 flex-shrink-0">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <p className="text-gray-700 text-sm font-medium">{issue}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 特徴セクション */}
        <section id="features" className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-14">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Features</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900">選ばれる3つの理由</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: "🎯",
                  title: "業務直結の実践演習",
                  desc: "抽象的な講義ではなく、受講者の実際の業務に合わせたオーダーメイドのワークショップ。研修翌日から使えるスキルを習得します。",
                },
                {
                  icon: "👨‍🏫",
                  title: "現場経験豊富な講師陣",
                  desc: "大手企業のAI導入プロジェクトを牽引してきた実務家が講師。理論だけでなく、現場のリアルな知見を伝えます。",
                },
                {
                  icon: "🔄",
                  title: "継続的なフォローアップ",
                  desc: "研修後も専用Slackコミュニティでのサポート、月1回のフォローアップ勉強会で、学びが定着するまで伴走します。",
                },
              ].map((feature) => (
                <div key={feature.title} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* カリキュラムセクション */}
        <section id="curriculum" className="py-20 bg-slate-900 text-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-14">
              <span className="text-blue-400 font-semibold text-sm uppercase tracking-widest">Curriculum</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-extrabold">研修カリキュラム</h2>
              <p className="mt-3 text-slate-400 max-w-xl mx-auto">基礎から応用まで、段階的に学べる全4モジュール構成。</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  module: "Module 1",
                  title: "AI基礎・生成AIの理解",
                  duration: "半日（4時間）",
                  topics: ["AIとは何か・機械学習の基礎", "生成AIの仕組みと種類", "ChatGPT・Gemini・Copilotの違い", "プロンプトエンジニアリング入門"],
                  color: "from-blue-500 to-blue-600",
                },
                {
                  module: "Module 2",
                  title: "業務効率化のためのAI活用",
                  duration: "1日（8時間）",
                  topics: ["文書作成・メール・レポートの自動化", "データ分析とAIの組み合わせ", "会議議事録・要約の自動生成", "業務フローへのAI組み込み"],
                  color: "from-indigo-500 to-indigo-600",
                },
                {
                  module: "Module 3",
                  title: "AIツール活用実践",
                  duration: "1日（8時間）",
                  topics: ["GitHub Copilotでのコーディング支援", "Notion AI・Microsoft 365 Copilot", "画像生成AIの業務活用", "ノーコードAIツールの導入"],
                  color: "from-violet-500 to-violet-600",
                },
                {
                  module: "Module 4",
                  title: "AI戦略・リスク管理",
                  duration: "半日（4時間）",
                  topics: ["AI導入の企画立案・ROI試算", "情報セキュリティとAIリスク", "著作権・プライバシーへの対応", "社内AI活用ガイドライン策定"],
                  color: "from-cyan-500 to-cyan-600",
                },
              ].map((item) => (
                <div key={item.module} className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/10 transition-colors">
                  <div className={`inline-block bg-gradient-to-r ${item.color} text-white text-xs font-bold px-3 py-1 rounded-full mb-3`}>
                    {item.module}
                  </div>
                  <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                  <p className="text-slate-400 text-sm mb-4">受講時間：{item.duration}</p>
                  <ul className="space-y-2">
                    {item.topics.map((topic) => (
                      <li key={topic} className="flex items-center gap-2 text-slate-300 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 対象者セクション */}
        <section id="target" className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-14">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Target</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900">こんな方におすすめ</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: "👔", role: "経営者・役員", desc: "AI戦略の立案と組織全体のデジタル変革を推進したい" },
                { icon: "📊", role: "マネージャー", desc: "チームの業務効率をAIで改善し、生産性を高めたい" },
                { icon: "💼", role: "ビジネス職", desc: "日々の業務をAIで自動化し、付加価値の高い仕事に集中したい" },
                { icon: "💻", role: "エンジニア・IT担当", desc: "AIツールの導入・運用を主導し、社内のAI活用を支援したい" },
              ].map((target) => (
                <div key={target.role} className="text-center p-6 rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all">
                  <div className="text-5xl mb-4">{target.icon}</div>
                  <h3 className="font-bold text-gray-900 mb-2">{target.role}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{target.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 実績・導入事例 */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { num: "500+", label: "導入企業数" },
                { num: "12,000+", label: "受講者数" },
                { num: "98%", label: "受講者満足度" },
                { num: "4.8/5.0", label: "講師評価平均" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl md:text-5xl font-extrabold">{stat.num}</div>
                  <div className="text-blue-200 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 受講者の声 */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-14">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900">受講者の声</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: "田中 健一",
                  role: "製造業 / 営業部長",
                  comment: "研修翌週からChatGPTで提案書を作成し始め、作業時間が半分以下になりました。実務に直結した内容で即効性があります。",
                  rating: 5,
                },
                {
                  name: "佐藤 美咲",
                  role: "IT企業 / プロジェクトマネージャー",
                  comment: "AIリスクの部分が特に参考になりました。セキュリティを守りながらAIを使うための具体的なガイドラインを社内で策定できました。",
                  rating: 5,
                },
                {
                  name: "山本 隆",
                  role: "金融 / 経営企画",
                  comment: "AI戦略の立案ワークショップは目から鱗でした。経営視点でのAI投資判断の枠組みが明確になり、社内提案に活かせています。",
                  rating: 5,
                },
              ].map((testimonial) => (
                <div key={testimonial.name} className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100">
                  <div className="flex mb-3">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-5 text-sm">&ldquo;{testimonial.comment}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold text-sm">
                      {testimonial.name[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">{testimonial.name}</div>
                      <div className="text-gray-500 text-xs">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-14">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">FAQ</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900">よくある質問</h2>
            </div>
            <div className="space-y-4">
              {[
                {
                  q: "AIの知識がゼロでも参加できますか？",
                  a: "はい、問題ありません。Module 1でAIの基礎からていねいに解説します。PCの基本操作ができれば、事前知識は不要です。",
                },
                {
                  q: "オンラインと対面どちらで受講できますか？",
                  a: "どちらにも対応しています。Zoomなどを使ったオンライン形式、または貴社会議室への出張研修が可能です。ハイブリッド形式もご相談ください。",
                },
                {
                  q: "参加人数の制限はありますか？",
                  a: "最小5名から最大100名以上まで対応可能です。人数に応じてグループワークの進め方を最適化します。",
                },
                {
                  q: "カリキュラムはカスタマイズできますか？",
                  a: "はい、貴社の業種・職種・課題に合わせてカスタマイズしたプログラムをご提案します。まずは無料相談でお気軽にご要望をお聞かせください。",
                },
                {
                  q: "研修後のサポートはありますか？",
                  a: "研修後も専用Slackコミュニティへの招待、月1回のフォローアップ勉強会（3ヶ月間）を無料で提供しています。",
                },
              ].map((faq, i) => (
                <details key={i} className="group bg-white border border-gray-200 rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-semibold text-gray-900 hover:bg-gray-50 transition-colors">
                    <span>{faq.q}</span>
                    <span className="text-blue-500 group-open:rotate-180 transition-transform text-xl flex-shrink-0 ml-4">▼</span>
                  </summary>
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed text-sm">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTAセクション */}
        <section id="contact" className="py-24 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              まずは無料相談から始めましょう
            </h2>
            <p className="text-blue-100 text-lg mb-10 leading-relaxed">
              貴社の状況をヒアリングした上で、最適な研修プランをご提案します。<br />
              費用は一切かかりません。お気軽にお問い合わせください。
            </p>
            <form className="bg-white rounded-2xl p-8 text-left shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">お名前 <span className="text-red-500">*</span></label>
                  <input type="text" placeholder="山田 太郎" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">会社名 <span className="text-red-500">*</span></label>
                  <input type="text" placeholder="株式会社〇〇" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">メールアドレス <span className="text-red-500">*</span></label>
                  <input type="email" placeholder="taro@example.com" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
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
                <textarea rows={4} placeholder="研修の目的、業種、現在のAI活用状況など、自由にお書きください" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none" />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl text-base transition-colors shadow-lg"
              >
                無料相談を申し込む
              </button>
              <p className="text-center text-gray-400 text-xs mt-3">通常2営業日以内にご返信します</p>
            </form>
          </div>
        </section>
      </main>

      {/* フッター */}
      <footer className="bg-slate-900 text-slate-400 py-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
                <span className="text-white text-xs font-bold">AI</span>
              </div>
              <span className="font-bold text-white">AI研修プログラム</span>
            </div>
            <nav className="flex gap-6 text-sm">
              <a href="#features" className="hover:text-white transition-colors">特徴</a>
              <a href="#curriculum" className="hover:text-white transition-colors">カリキュラム</a>
              <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
              <a href="#contact" className="hover:text-white transition-colors">お問い合わせ</a>
            </nav>
            <p className="text-sm">© 2024 AI研修プログラム. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
