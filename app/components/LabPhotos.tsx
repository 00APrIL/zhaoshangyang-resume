'use client';

const labPhotos = [
  {
    src: '/images/a09b335b57ed27bc3b2483498d3b63b.jpg',
    title: '植物组织培养',
    description: '在实验室进行植物材料的组织培养操作',
  },
  {
    src: '/images/4428b58a95872908f3c55d349db9ecb.jpg',
    title: '实验操作',
    description: '进行分子生物学相关实验',
  },
  {
    src: '/images/4dfb4742b4f7bae3227f88685ab11ca.jpg',
    title: '样品处理',
    description: '对实验样品进行精细处理',
  },
  {
    src: '/images/832e2412b8359c2f055808d2f1f7b3b.jpg',
    title: '实验室工作',
    description: '在实验室专注科研',
  },
  {
    src: '/images/87fe29148577da137d2376a9f1fd847.jpg',
    title: '实验记录',
    description: '详细记录实验数据',
  },
  {
    src: '/images/9a8d8cefd4d2151825dd149f8917975.jpg',
    title: '数据分析',
    description: '分析实验结果数据',
  },
];

export default function LabPhotos() {
  return (
    <section id="lab" className="py-24 bg-[#141413] text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#c96442] text-sm font-medium tracking-wider uppercase mb-4 block">
            实验室
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            科研日常
          </h2>
          <p className="max-w-2xl mx-auto text-[#87867f] text-lg">
            在实验室中的科研实践，从理论到实践，培养扎实的实验技能
          </p>
        </div>

        {/* Photo gallery */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {labPhotos.map((photo, index) => (
            <div
              key={photo.src}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] bg-[#30302e]"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${photo.src})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="font-serif text-lg font-bold mb-1">{photo.title}</h3>
                <p className="text-sm text-[#b0aea5]">{photo.description}</p>
              </div>
              <div className="absolute top-4 right-4 w-8 h-8 bg-[#c96442] rounded-full flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>
            </div>
          ))}
        </div>

        {/* Lab skills */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="bg-[#30302e] rounded-2xl p-8">
            <h3 className="font-serif text-2xl font-bold mb-6">实验技能</h3>
            <div className="space-y-4">
              {[
                { skill: '分子克隆与基因工程', level: 90 },
                { skill: 'PCR与RT-qPCR', level: 85 },
                { skill: '蛋白表达与纯化', level: 80 },
                { skill: '植物组织培养', level: 85 },
                { skill: '细胞培养技术', level: 75 },
              ].map((item) => (
                <div key={item.skill}>
                  <div className="flex justify-between mb-2">
                    <span className="text-[#b0aea5]">{item.skill}</span>
                    <span className="text-[#c96442]">{item.level}%</span>
                  </div>
                  <div className="h-2 bg-[#141413] rounded-full">
                    <div
                      className="h-2 bg-[#c96442] rounded-full transition-all duration-1000"
                      style={{ width: `${item.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#30302e] rounded-2xl p-8">
            <h3 className="font-serif text-2xl font-bold mb-6">科研成果</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#c96442]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#c96442]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">学术论文发表</h4>
                  <p className="text-sm text-[#b0aea5]">
                    参与发表研究论文于国际期刊
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#c96442]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#c96442]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">项目立项</h4>
                  <p className="text-sm text-[#b0aea5]">
                    国家级大创项目及校级科技创新基金
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#c96442]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[#c96442]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">竞赛获奖</h4>
                  <p className="text-sm text-[#b0aea5]">
                    多项国家级、省级竞赛荣誉
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
