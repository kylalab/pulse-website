const members = [
  {
    name: '박지현',
    role: '공동창립자',
    badge: '기술 총괄',
    intro:
      '데이터 사이언스를 기반으로 시장의 시그널을 분석하며 빅테크와 글로벌 매크로의 접점을 탐구하는 투자자입니다. 방대한 데이터를 통해 금리·환율 등 거시지표와 해양시추·광통신 등 딥테크 섹터의 상관관계를 도출하고 이를 퀀트 모델 기반의 미국 주식 자산 배분 전략으로 연결하는 데 집중하고 있습니다.',
    sectors: ['빅테크', '통신', '해양시추', '연료전지', '미국주식'],
    initials: '박',
  },
  {
    name: '이범수',
    role: '공동창립자',
    badge: null,
    intro:
      '반도체 엔지니어로서 쌓은 현장의 기술적 통찰을 바탕으로 시장의 거시적 흐름을 분석하는 탑다운 투자자입니다. 특히 글로벌 빅테크 기업들의 자본배치 전략을 추적하며 자본의 향방, 즉 시대정신이 머무는 섹터에 집중합니다. 기술의 근간이 되는 반도체·통신부터 오프쇼어·에너지 등 실물 자산의 사이클까지 폭넓게 연구하며 투자의 기회를 발굴합니다.',
    sectors: ['반도체', '통신', '조선', '오프쇼어', '에너지', '바이오'],
    initials: '이',
  },
];

export default function MembersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-[#1a3a5c] text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase">Our Team</span>
          <h1 className="text-4xl font-black mt-2 tracking-wide">Members</h1>
          <div className="w-16 h-1 bg-[#c9a84c] mt-4" />
          <p className="text-gray-300 mt-4 text-sm">
            PULSE를 이끌어가는 2인 멤버를 소개합니다.
          </p>
        </div>
      </div>

      {/* Members Grid */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {members.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              {/* Avatar */}
              <div className="flex items-center gap-5 mb-6">
                <div className="w-20 h-20 rounded-full bg-[#1a3a5c] flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-black text-white">{member.initials}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-[#1a3a5c]">{member.name}</h3>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="text-xs font-semibold text-[#c9a84c] bg-amber-50 border border-[#c9a84c]/30 px-3 py-1 rounded-full">
                      {member.role}
                    </span>
                    {member.badge && (
                      <span className="text-xs font-semibold text-[#c9a84c] bg-amber-50 border border-[#c9a84c]/30 px-3 py-1 rounded-full">
                        {member.badge}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="w-full h-px bg-gray-100 mb-6" />

              {/* Intro */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{member.intro}</p>

              {/* Sectors */}
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                  관심 섹터
                </p>
                <div className="flex flex-wrap gap-2">
                  {member.sectors.map((sector) => (
                    <span
                      key={sector}
                      className="text-xs font-medium px-3 py-1.5 bg-[#1a3a5c] text-white rounded-full"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 bg-[#1a3a5c] rounded-2xl p-10 text-center text-white">
          <h3 className="text-2xl font-bold mb-3">함께 시장을 분석하고 싶으신가요?</h3>
          <p className="text-gray-300 text-sm mb-6">
            PULSE는 깊이 있는 투자 분석과 지식 공유에 관심 있는 분들과의 교류를 환영합니다.
          </p>
          <div className="flex items-center justify-center gap-2 text-[#c9a84c] text-sm font-semibold">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>pulsestudygroup@gmail.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}
