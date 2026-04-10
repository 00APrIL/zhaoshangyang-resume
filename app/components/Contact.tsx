'use client';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#f5f4ed]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left column - Text */}
          <div>
            <span className="text-[#c96442] text-sm font-medium tracking-wider uppercase mb-4 block">
              联系我
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#141413] mb-6">
              期待与您交流
            </h2>
            <p className="text-[#5e5d59] text-lg mb-8 leading-relaxed">
              如果您对我的科研经历或项目经验感兴趣，欢迎与我联系。我期待能在生物技术领域贡献自己的力量。
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#c96442] rounded-xl flex items-center justify-center text-white">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[#87867f] text-sm">邮箱</div>
                  <a href="mailto:sofunnyworld@163.com" className="text-[#141413] font-medium hover:text-[#c96442] transition-colors">
                    sofunnyworld@163.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#c96442] rounded-xl flex items-center justify-center text-white">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[#87867f] text-sm">电话</div>
                  <a href="tel:17605168985" className="text-[#141413] font-medium hover:text-[#c96442] transition-colors">
                    176-0516-8985
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#c96442] rounded-xl flex items-center justify-center text-white">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[#87867f] text-sm">期望工作地点</div>
                  <div className="text-[#141413] font-medium">苏州、南京、无锡</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column - CTA Card */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-[#f0eee6]">
            <div className="text-center">
              <div className="w-24 h-24 bg-[#c96442] rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-serif font-bold">
                赵
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#141413] mb-2">
                赵尚阳
              </h3>
              <p className="text-[#5e5d59] mb-6">生物技术 | 应届本科</p>

              <div className="flex justify-center gap-4 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#c96442]">3.91</div>
                  <div className="text-xs text-[#87867f]">GPA</div>
                </div>
                <div className="w-px bg-[#f0eee6]" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#c96442]">前10%</div>
                  <div className="text-xs text-[#87867f]">专业排名</div>
                </div>
                <div className="w-px bg-[#f0eee6]" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#c96442]">CET-6</div>
                  <div className="text-xs text-[#87867f]">英语六级</div>
                </div>
              </div>

              <a
                href="mailto:sofunnyworld@163.com"
                className="btn-primary w-full block text-center"
              >
                发送邮件
              </a>

              <p className="mt-6 text-sm text-[#87867f]">
                通常会在24小时内回复
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
