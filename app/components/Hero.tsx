'use client';

import { useEffect, useRef } from 'react';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#c96442]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#c96442]/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <div className="text-center">
          {/* Badge */}
          <div className="animate-on-scroll opacity-0 mb-6">
            <span className="inline-block px-4 py-2 bg-[#c96442]/10 text-[#c96442] rounded-full text-sm font-medium">
              生物技术专业 | 应届本科
            </span>
          </div>

          {/* Main heading */}
          <h1 className="animate-on-scroll opacity-0 font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-[#141413] mb-6 leading-tight">
            赵尚阳
          </h1>

          {/* Subtitle */}
          <p className="animate-on-scroll opacity-0 text-2xl md:text-3xl text-[#5e5d59] mb-4 font-light">
            生物科研工作者
          </p>

          {/* Description */}
          <p className="animate-on-scroll opacity-0 max-w-2xl mx-auto text-lg text-[#87867f] mb-10 leading-relaxed">
            吉林农业大学生物技术专业，GPA 3.91/5（专业前10%）
            <br />
            拥有丰富的科研项目经验，擅长分子生物学与基因工程
          </p>

          {/* Stats */}
          <div className="animate-on-scroll opacity-0 flex flex-wrap justify-center gap-8 md:gap-16 mb-12">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#c96442] mb-1">3.91</div>
              <div className="text-sm text-[#87867f]">GPA/5</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#c96442] mb-1">4+</div>
              <div className="text-sm text-[#87867f]">科研项目</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#c96442] mb-1">7+</div>
              <div className="text-sm text-[#87867f]">获奖荣誉</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#c96442] mb-1">CET-6</div>
              <div className="text-sm text-[#87867f]">英语六级</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="animate-on-scroll opacity-0 flex flex-wrap justify-center gap-4">
            <a href="#projects" className="btn-primary">
              查看项目
            </a>
            <a
              href="#contact"
              className="px-7 py-3 border-2 border-[#c96442] text-[#c96442] rounded-lg font-medium hover:bg-[#c96442] hover:text-white transition-all"
            >
              联系我
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-[#c96442]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
