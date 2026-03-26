const timeline = [
  {
    date: '2026.03',
    title: 'PULSE 출범',
    description: '투자에 관심 있는 2인이 모여 PULSE 스터디 그룹을 결성했습니다. 데이터 기반 분석과 깊이 있는 리서치를 통해 시장을 함께 읽어나가기로 했습니다.',
    type: 'milestone',
  },
];

export default function AchievementPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-[#1a3a5c] text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase">Track Record</span>
          <h1 className="text-4xl font-black mt-2 tracking-wide">Achievement</h1>
          <div className="w-16 h-1 bg-[#c9a84c] mt-4" />
          <p className="text-gray-300 mt-4 text-sm">
            PULSE의 활동 기록입니다.
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[5.5rem] top-0 bottom-0 w-px bg-gray-200 hidden sm:block" />

          <div className="space-y-10">
            {timeline.map((item, idx) => (
              <div key={idx} className="relative flex flex-col sm:flex-row gap-4 sm:gap-8">
                {/* Date */}
                <div className="sm:w-20 flex-shrink-0 text-right pt-1">
                  <span className="inline-block bg-[#1a3a5c] text-white text-xs font-semibold px-3 py-1.5 rounded-full whitespace-nowrap">
                    {item.date}
                  </span>
                </div>

                {/* Dot on timeline */}
                <div className="absolute left-[5.5rem] top-2.5 w-3 h-3 rounded-full border-2 border-[#c9a84c] bg-[#c9a84c] -translate-x-1.5 hidden sm:block" />

                {/* Card */}
                <div className="flex-1 bg-white rounded-2xl p-6 border border-[#c9a84c]/30 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#c9a84c] text-white">
                      시작
                    </span>
                    <h3 className="text-base font-bold text-[#1a3a5c]">{item.title}</h3>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Future placeholder */}
          <div className="relative flex flex-col sm:flex-row gap-4 sm:gap-8 mt-10">
            <div className="sm:w-20 flex-shrink-0" />
            <div className="absolute left-[5.5rem] top-3 w-3 h-3 rounded-full border-2 border-dashed border-gray-300 bg-white -translate-x-1.5 hidden sm:block" />
            <div className="flex-1 bg-white rounded-2xl p-6 border border-dashed border-gray-200">
              <p className="text-sm text-gray-400 text-center">앞으로 채워질 기록들 ...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
