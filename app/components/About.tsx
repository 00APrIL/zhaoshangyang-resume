'use client';

export default function About() {
  const skills = [
    '分子生物学',
    '基因工程',
    '细胞培养',
    '植物组织培养',
    'PCR技术',
    '蛋白表达',
    '实验设计',
    '数据分析',
    '科研写作',
    '团队协作',
  ];

  return (
    <section id="about" className="py-24 bg-[#faf9f5]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left column - About text */}
          <div>
            <span className="text-[#c96442] text-sm font-medium tracking-wider uppercase mb-4 block">
              关于我
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#141413] mb-8">
              热爱科研的
              <br />
              生物技术学者
            </h2>
            <div className="space-y-6 text-[#5e5d59] leading-relaxed">
              <p>
                我是赵尚阳，吉林农业大学生物技术专业应届本科毕业生。在校期间，我始终保持对生物科学的热爱与探索精神，GPA达到3.91/5，位列专业前10%。
              </p>
              <p>
                通过参与多个国家级和省级科研项目，我积累了丰富的实验室经验，特别是在分子生物学、基因工程和植物生物技术领域。我具备扎实的理论基础和熟练的实验操作技能，能够独立完成从实验设计到数据分析的完整科研流程。
              </p>
              <p>
                除了专业能力，我还注重团队协作和沟通能力的培养。曾担任学生会思想建设部副部长，组织策划多项思想教育活动，锻炼了出色的组织协调和文案撰写能力。
              </p>
            </div>

            {/* Contact info cards */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="bg-[#f5f4ed] p-4 rounded-lg border border-[#f0eee6]">
                <div className="text-[#87867f] text-xs uppercase tracking-wider mb-1">电话</div>
                <div className="text-[#141413] font-medium">176-0516-8985</div>
              </div>
              <div className="bg-[#f5f4ed] p-4 rounded-lg border border-[#f0eee6]">
                <div className="text-[#87867f] text-xs uppercase tracking-wider mb-1">邮箱</div>
                <div className="text-[#141413] font-medium text-sm">sofunnyworld@163.com</div>
              </div>
              <div className="bg-[#f5f4ed] p-4 rounded-lg border border-[#f0eee6]">
                <div className="text-[#87867f] text-xs uppercase tracking-wider mb-1">年龄</div>
                <div className="text-[#141413] font-medium">23岁</div>
              </div>
              <div className="bg-[#f5f4ed] p-4 rounded-lg border border-[#f0eee6]">
                <div className="text-[#87867f] text-xs uppercase tracking-wider mb-1">政治面貌</div>
                <div className="text-[#141413] font-medium">共青团员</div>
              </div>
            </div>
          </div>

          {/* Right column - Skills */}
          <div>
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-[#f0eee6]">
              <h3 className="font-serif text-2xl font-bold text-[#141413] mb-2">
                专业技能
              </h3>
              <p className="text-[#87867f] mb-8">
                通过课程学习和项目实践掌握的核心能力
              </p>

              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 p-3 bg-[#f5f4ed] rounded-lg hover:bg-[#e8e6dc] transition-colors"
                  >
                    <div className="w-8 h-8 bg-[#c96442] rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {index + 1}
                    </div>
                    <span className="text-[#141413] font-medium">{skill}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-[#f0eee6]">
                <h4 className="font-medium text-[#141413] mb-4">语言能力</h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-[#5e5d59]">英语 CET-6</span>
                      <span className="text-[#c96442] font-medium">熟练</span>
                    </div>
                    <div className="h-2 bg-[#f0eee6] rounded-full">
                      <div className="h-2 bg-[#c96442] rounded-full w-[85%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-[#5e5d59]">外研社国才杯金奖</span>
                      <span className="text-[#c96442] font-medium">获奖</span>
                    </div>
                    <div className="h-2 bg-[#f0eee6] rounded-full">
                      <div className="h-2 bg-[#c96442] rounded-full w-[95%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Education section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <span className="text-[#c96442] text-sm font-medium tracking-wider uppercase mb-4 block">
              教育背景
            </span>
            <h2 className="font-serif text-4xl font-bold text-[#141413]">
              学术历程
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-[#f0eee6]">
            <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8">
              <div className="w-20 h-20 bg-[#c96442] rounded-2xl flex items-center justify-center text-white font-serif text-3xl font-bold">
                吉
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-2xl font-bold text-[#141413]">
                  吉林农业大学
                </h3>
                <p className="text-[#5e5d59]">生物技术专业 | 本科 | 2022.09 - 至今</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-[#c96442]">3.91</div>
                <div className="text-sm text-[#87867f]">GPA/5</div>
              </div>
            </div>

            <div className="border-t border-[#f0eee6] pt-8">
              <h4 className="font-medium text-[#141413] mb-4">主修课程</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  '基础病原学',
                  '免疫与寄生虫学',
                  '病理学',
                  '细胞与免疫学技术',
                  '临床诊断与分子应用',
                  '细胞工程',
                  '分子生物遗传工程',
                  '基因工程原理',
                  '微生物遗传',
                  '生物化学',
                  '生物信息学',
                  '线性代数与概率论',
                ].map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1 bg-[#f5f4ed] text-[#5e5d59] rounded-full text-sm"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
