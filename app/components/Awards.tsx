'use client';

const awards = [
  {
    title: '第十四届"挑战杯"国赛铜奖',
    level: '国家级',
    year: '2024',
    description: '中国大学生创业计划竞赛',
    color: '#c96442',
  },
  {
    title: '生命科学竞赛国赛三等奖',
    level: '国家级',
    year: '2024',
    description: '第九届全国大学生生命科学竞赛（科学探究类）',
    color: '#c96442',
  },
  {
    title: '生命科学竞赛国赛二等奖',
    level: '国家级',
    year: '2024',
    description: '第九届全国大学生生命科学竞赛（创新创业类）',
    color: '#c96442',
  },
  {
    title: '生命科学竞赛省赛二等奖',
    level: '省级',
    year: '2024',
    description: '第十届全国大学生生命科学竞赛（科学探究类）',
    color: '#d97757',
  },
  {
    title: '中国国际大学生创新大赛',
    level: '省级',
    year: '2024',
    description: '省赛铜奖',
    color: '#d97757',
  },
  {
    title: '"建行杯"国际大学生创新大赛',
    level: '省级',
    year: '2024',
    description: '省赛铜奖',
    color: '#d97757',
  },
  {
    title: '外研社国才杯综合能力金奖',
    level: '校级',
    year: '2024',
    description: '全国大学生外语能力大赛',
    color: '#5e5d59',
  },
  {
    title: '外研社国才杯阅读二等奖',
    level: '校级',
    year: '2024',
    description: '全国大学生外语能力大赛',
    color: '#5e5d59',
  },
  {
    title: '专业奖学金',
    level: '校级',
    year: '2022-2024',
    description: '二等奖学金2次、三等奖学金1次',
    color: '#5e5d59',
  },
];

export default function Awards() {
  return (
    <section id="awards" className="py-24 bg-[#faf9f5]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#c96442] text-sm font-medium tracking-wider uppercase mb-4 block">
            荣誉证书
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#141413] mb-6">
            获奖情况
          </h2>
          <p className="max-w-2xl mx-auto text-[#87867f] text-lg">
            在学术竞赛和综合素质方面获得的认可与荣誉
          </p>
        </div>

        {/* Award stats */}
        <div className="grid grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 bg-white rounded-2xl shadow-md border border-[#f0eee6]">
            <div className="text-4xl font-bold text-[#c96442] mb-2">3</div>
            <div className="text-[#87867f]">国家级奖项</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-md border border-[#f0eee6]">
            <div className="text-4xl font-bold text-[#c96442] mb-2">3</div>
            <div className="text-[#87867f]">省级奖项</div>
          </div>
          <div className="text-center p-6 bg-white rounded-2xl shadow-md border border-[#f0eee6]">
            <div className="text-4xl font-bold text-[#c96442] mb-2">5+</div>
            <div className="text-[#87867f]">校级荣誉</div>
          </div>
        </div>

        {/* Awards list */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {awards.map((award, index) => (
            <div
              key={award.title}
              className="bg-white rounded-xl p-6 shadow-md border border-[#f0eee6] card-hover"
            >
              <div className="flex items-start justify-between mb-4">
                <span
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: `${award.color}15`,
                    color: award.color,
                  }}
                >
                  {award.level}
                </span>
                <span className="text-[#87867f] text-sm">{award.year}</span>
              </div>

              <h3 className="font-serif text-lg font-bold text-[#141413] mb-2">
                {award.title}
              </h3>
              <p className="text-[#5e5d59] text-sm">{award.description}</p>

              <div className="mt-4 pt-4 border-t border-[#f0eee6]">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5"
                    style={{ color: award.color }}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm text-[#87867f]">已验证</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
