export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0d2240 0%, #1a3a5c 50%, #1e4a72 100%)',
        }}
      >
        {/* Gold accent decorations */}
        <div className="absolute top-20 left-10 w-40 h-40 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #c9a84c, transparent)' }} />
        <div className="absolute bottom-20 right-10 w-64 h-64 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #c9a84c, transparent)' }} />
        <div className="absolute top-1/2 left-1/4 w-1 h-32 bg-[#c9a84c] opacity-20 rotate-12" />
        <div className="absolute top-1/3 right-1/4 w-1 h-24 bg-[#c9a84c] opacity-20 -rotate-12" />

        <div className="relative z-10 text-center px-4">
          <div className="flex items-center justify-center mb-4">
            <span className="text-[#c9a84c] text-sm font-semibold tracking-[0.4em] uppercase">
              Investment Study Group
            </span>
          </div>
          <h1 className="text-8xl sm:text-9xl font-black text-white tracking-widest mb-6">
            PULSE
            <span className="text-[#c9a84c]">.</span>
          </h1>
          <p className="text-2xl sm:text-3xl text-gray-300 font-light mb-4 tracking-wide">
            시장의 맥박을 짚는다
          </p>
          <p className="text-gray-400 text-base sm:text-lg max-w-md mx-auto leading-relaxed">
            투자에 관심 있는 2인이 모여 시장의 흐름을 함께 읽는 스터디
          </p>
          <div className="mt-10 flex items-center justify-center space-x-4">
            <div className="w-12 h-px bg-[#c9a84c] opacity-60" />
            <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">Since 2026</span>
            <div className="w-12 h-px bg-[#c9a84c] opacity-60" />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50">
          <span className="text-white text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-white animate-pulse" />
        </div>
      </section>

      {/* About / Feature Cards Section */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#1a3a5c] mb-4">About PULSE</h2>
            <div className="w-16 h-1 bg-[#c9a84c] mx-auto mb-4" />
            <p className="text-gray-500 max-w-xl mx-auto">
              시장의 모든 신호를 포착하고, 데이터로 검증하며, 수익으로 연결합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group p-8 border border-gray-100 rounded-2xl hover:shadow-lg transition-shadow duration-300 hover:border-[#c9a84c]">
              <div className="w-14 h-14 rounded-xl bg-[#1a3a5c] flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-[#c9a84c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#1a3a5c] mb-3">분석</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                기업 재무제표부터 거시경제 지표까지, 다층적 분석 프레임워크로 투자 기회를 발굴합니다. 퀀트 모델과 펀더멘털 분석을 결합한 접근법을 추구합니다.
              </p>
            </div>

            {/* Card 2 */}
            <div className="group p-8 border border-gray-100 rounded-2xl hover:shadow-lg transition-shadow duration-300 hover:border-[#c9a84c]">
              <div className="w-14 h-14 rounded-xl bg-[#1a3a5c] flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-[#c9a84c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#1a3a5c] mb-3">리서치</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                국내외 산업 트렌드와 개별 기업에 대한 심층 리서치 리포트를 정기적으로 작성합니다. 학문적 엄밀함과 실전 투자의 관점을 균형 있게 담습니다.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group p-8 border border-gray-100 rounded-2xl hover:shadow-lg transition-shadow duration-300 hover:border-[#c9a84c]">
              <div className="w-14 h-14 rounded-xl bg-[#1a3a5c] flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-[#c9a84c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#1a3a5c] mb-3">성과</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                투자 대회 참가와 외부 발표를 통해 연구의 질을 검증합니다. 이론과 실전을 연결하는 성과 중심의 스터디를 지향합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Study Description Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase">What is PULSE?</span>
              <h2 className="text-3xl font-bold text-[#1a3a5c] mt-3 mb-6 leading-tight">
                시장의 신호를 읽고,<br />
                데이터로 검증하고,<br />
                투자로 증명합니다.
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                PULSE는 투자에 관심 있는 2인이 모여 만든 스터디 그룹입니다. 단순한 정보 공유를 넘어, 체계적인 리서치와 데이터 기반 의사결정을 통해 실질적인 투자 역량을 키워나갑니다.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                거시경제 분석부터 개별 기업 밸류에이션까지, 국내외 다양한 섹터를 아우르는 폭넓은 시각과 깊이 있는 분석을 추구합니다. 정기 세션을 통해 시장을 함께 읽고, 투자 아이디어를 나눕니다.
              </p>
              <div className="flex flex-wrap gap-3">
                {['매크로 분석', '기업 리서치', '퀀트 전략', '포트폴리오 관리', '리스크 관리'].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 bg-white border border-[#1a3a5c] text-[#1a3a5c] text-xs font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-5">
              {[
                {
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  ),
                  title: '데이터 기반 분석',
                  desc: '감이 아닌 숫자로 시장을 읽습니다.',
                },
                {
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  ),
                  title: '깊이 있는 리서치',
                  desc: '리포트를 쓰며 생각을 정제합니다.',
                },
                {
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  ),
                  title: '2인 스터디',
                  desc: '서로 다른 시각이 더 나은 판단을 만듭니다.',
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#1a3a5c] flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#c9a84c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {item.icon}
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#1a3a5c]">{item.title}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
