'use client';

const projects = [
  {
    id: 1,
    title: 'UV-B诱导CtDREB52调控类黄酮生物合成的研究',
    category: '大创项目',
    role: '项目负责人',
    period: '2024',
    description:
      '作为负责人申请并获得国家级大学生创新训练计划项目立项。研究UV-B辐射诱导下CtDREB52转录因子对类黄酮生物合成途径的调控机制，为植物抗逆育种提供理论基础。',
    highlights: [
      '国家级大学生创新训练计划项目',
      '分子生物学与基因工程结合',
      '转录因子功能研究',
      '植物抗逆机制探索',
    ],
    tags: ['分子生物学', '基因工程', '植物抗逆', '转录因子'],
  },
  {
    id: 2,
    title: '生命科学竞赛（科学探究类）',
    category: '科研竞赛',
    role: '团队负责人',
    period: '2023-2024',
    description:
      '带领团队完成科学探究项目，获得第九届全国大学生生命科学竞赛（科学探究类）三等奖，以及第十届省赛二等奖。项目涉及完整的科研流程，从文献调研到实验设计、数据分析。',
    highlights: [
      '全国赛三等奖',
      '省赛二等奖',
      '完整科研流程训练',
      '团队协作与项目管理',
    ],
    tags: ['科研竞赛', '科学探究', '实验设计', '数据分析'],
  },
  {
    id: 3,
    title: '第十四届"挑战杯"创业计划竞赛',
    category: '创新创业',
    role: '项目负责人',
    period: '2024',
    description:
      '作为负责人参与第十四届"挑战杯"秦创原中国大学生创业计划竞赛，获得国家级铜奖。项目将科研成果转化为创业方案，锻炼了从科研到商业的转化能力。',
    highlights: [
      '国家级铜奖',
      '科研转化商业',
      '创业计划书撰写',
      '路演与答辩',
    ],
    tags: ['创新创业', '挑战杯', '科研转化', '商业计划'],
  },
  {
    id: 4,
    title: '利用烟草毛状根体系生产LRpG抗菌肽',
    category: '大创项目',
    role: '核心成员',
    period: '2023-2024',
    description:
      '参与校级科技创新基金项目，利用烟草毛状根体系作为生物反应器生产LRpG抗菌肽。掌握了植物组织培养、毛状根诱导、蛋白表达与检测等关键技术。',
    highlights: [
      '校级科技创新基金',
      '植物组织培养',
      '毛状根诱导技术',
      '抗菌肽生产',
    ],
    tags: ['植物生物技术', '毛状根', '抗菌肽', '组织培养'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-[#f5f4ed]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#c96442] text-sm font-medium tracking-wider uppercase mb-4 block">
            项目经历
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#141413] mb-6">
            科研与竞赛项目
          </h2>
          <p className="max-w-2xl mx-auto text-[#87867f] text-lg">
            通过参与各类科研项目和竞赛，积累了丰富的实践经验，从分子水平到应用转化，全面提升科研素养
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`bg-white rounded-2xl p-8 shadow-lg border border-[#f0eee6] card-hover ${
                index === 0 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-[#c96442]/10 text-[#c96442] rounded-full text-xs font-medium">
                      {project.category}
                    </span>
                    <span className="text-[#87867f] text-sm">{project.period}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-[#141413] mb-3">
                    {project.title}
                  </h3>

                  <p className="text-[#5e5d59] mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-[#f5f4ed] text-[#5e5d59] rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="border-t border-[#f0eee6] pt-4">
                    <div className="text-sm text-[#87867f] mb-2">项目亮点</div>
                    <ul className="grid grid-cols-2 gap-2">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-2 text-sm text-[#5e5d59]"
                        >
                          <svg
                            className="w-4 h-4 text-[#c96442] flex-shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="md:w-32 flex-shrink-0">
                  <div className="bg-[#f5f4ed] rounded-xl p-4 text-center">
                    <div className="text-[#87867f] text-xs mb-1">担任角色</div>
                    <div className="text-[#141413] font-medium text-sm">
                      {project.role}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
