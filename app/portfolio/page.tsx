const stocks = [
  { name: '삼성전자', ticker: '005930', sector: '반도체', buyPrice: 71000, currentPrice: 82500, quantity: 50, buyDate: '2023.09' },
  { name: 'SK하이닉스', ticker: '000660', sector: '반도체', buyPrice: 145000, currentPrice: 198000, quantity: 20, buyDate: '2023.11' },
  { name: 'NVIDIA', ticker: 'NVDA', sector: 'AI/반도체', buyPrice: 485, currentPrice: 875, quantity: 5, buyDate: '2023.10' },
  { name: 'Apple', ticker: 'AAPL', sector: '빅테크', buyPrice: 178, currentPrice: 220, quantity: 8, buyDate: '2023.08' },
  { name: 'LG에너지솔루션', ticker: '373220', sector: '2차전지', buyPrice: 385000, currentPrice: 320000, quantity: 10, buyDate: '2024.01' },
  { name: '카카오', ticker: '035720', sector: '플랫폼', buyPrice: 58000, currentPrice: 42000, quantity: 30, buyDate: '2024.02' },
  { name: 'Microsoft', ticker: 'MSFT', sector: '빅테크', buyPrice: 390, currentPrice: 415, quantity: 6, buyDate: '2023.12' },
  { name: 'POSCO홀딩스', ticker: '005490', sector: '소재', buyPrice: 520000, currentPrice: 610000, quantity: 5, buyDate: '2024.03' },
  { name: '셀트리온', ticker: '068270', sector: '바이오', buyPrice: 178000, currentPrice: 195000, quantity: 15, buyDate: '2024.04' },
  { name: 'Amazon', ticker: 'AMZN', sector: '빅테크', buyPrice: 178, currentPrice: 205, quantity: 7, buyDate: '2024.01' },
  { name: '현대차', ticker: '005380', sector: '자동차', buyPrice: 215000, currentPrice: 248000, quantity: 12, buyDate: '2024.02' },
  { name: '한화에어로스페이스', ticker: '012450', sector: '방산', buyPrice: 198000, currentPrice: 285000, quantity: 8, buyDate: '2024.03' },
];

function calcReturn(buy: number, current: number): number {
  return ((current - buy) / buy) * 100;
}

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

const sortedStocks = [...stocks].sort(
  (a, b) => calcReturn(b.buyPrice, b.currentPrice) - calcReturn(a.buyPrice, a.currentPrice)
);

const totalValue = stocks.reduce((sum, s) => sum + s.currentPrice * s.quantity, 0);
const totalCost = stocks.reduce((sum, s) => sum + s.buyPrice * s.quantity, 0);
const avgReturn = ((totalValue - totalCost) / totalCost) * 100;

const positiveCount = stocks.filter((s) => s.currentPrice >= s.buyPrice).length;
const negativeCount = stocks.filter((s) => s.currentPrice < s.buyPrice).length;

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-[#1a3a5c] text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase">Holdings</span>
          <h1 className="text-4xl font-black mt-2 tracking-wide">Portfolio</h1>
          <div className="w-16 h-1 bg-[#c9a84c] mt-4" />
          <p className="text-gray-300 mt-4 text-sm">
            PULSE의 현재 보유 종목 현황입니다. 수익률 기준 내림차순 정렬.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="text-xs text-gray-400 mb-1">총 포트폴리오 가치</div>
            <div className="text-xl font-black text-[#1a3a5c]">
              {formatNumber(Math.round(totalValue / 1000))}K
            </div>
            <div className="text-xs text-gray-400 mt-1">원 + USD 혼합</div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="text-xs text-gray-400 mb-1">평균 수익률</div>
            <div
              className={`text-xl font-black ${
                avgReturn >= 0 ? 'text-green-600' : 'text-red-500'
              }`}
            >
              {avgReturn >= 0 ? '+' : ''}
              {avgReturn.toFixed(2)}%
            </div>
            <div className="text-xs text-gray-400 mt-1">매입가 기준</div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="text-xs text-gray-400 mb-1">수익 종목</div>
            <div className="text-xl font-black text-green-600">{positiveCount}종목</div>
            <div className="text-xs text-gray-400 mt-1">플러스 수익률</div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="text-xs text-gray-400 mb-1">손실 종목</div>
            <div className="text-xl font-black text-red-500">{negativeCount}종목</div>
            <div className="text-xs text-gray-400 mt-1">마이너스 수익률</div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden sm:block bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-[#1a3a5c] text-white text-xs uppercase tracking-wider">
                <th className="px-6 py-4 text-left">종목명</th>
                <th className="px-6 py-4 text-left">티커</th>
                <th className="px-6 py-4 text-left">섹터</th>
                <th className="px-6 py-4 text-right">매수가</th>
                <th className="px-6 py-4 text-right">현재가</th>
                <th className="px-6 py-4 text-right">수량</th>
                <th className="px-6 py-4 text-right">수익률</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {sortedStocks.map((stock, idx) => {
                const ret = calcReturn(stock.buyPrice, stock.currentPrice);
                const isPos = ret >= 0;
                return (
                  <tr key={stock.ticker} className="hover:bg-gray-50 transition-colors duration-100">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-full bg-[#1a3a5c] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-sm font-semibold text-gray-800">{stock.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-mono font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {stock.ticker}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium text-[#1a3a5c] bg-blue-50 px-2.5 py-1 rounded-full border border-[#1a3a5c]/15">
                        {stock.sector}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-sm text-gray-600 font-medium">
                      {formatNumber(stock.buyPrice)}
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-semibold text-gray-800">
                      {formatNumber(stock.currentPrice)}
                    </td>
                    <td className="px-6 py-4 text-right text-sm text-gray-500">
                      {stock.quantity}주
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={`inline-block text-sm font-bold px-3 py-1 rounded-full ${
                          isPos
                            ? 'bg-green-50 text-green-600'
                            : 'bg-red-50 text-red-500'
                        }`}
                      >
                        {isPos ? '+' : ''}
                        {ret.toFixed(2)}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden space-y-4">
          {sortedStocks.map((stock, idx) => {
            const ret = calcReturn(stock.buyPrice, stock.currentPrice);
            const isPos = ret >= 0;
            return (
              <div
                key={stock.ticker}
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-[#1a3a5c] text-white text-xs font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div>
                      <span className="text-sm font-bold text-gray-800">{stock.name}</span>
                      <span className="text-xs text-gray-400 font-mono ml-2">{stock.ticker}</span>
                    </div>
                  </div>
                  <span
                    className={`text-sm font-bold px-3 py-1 rounded-full ${
                      isPos ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'
                    }`}
                  >
                    {isPos ? '+' : ''}
                    {ret.toFixed(2)}%
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="bg-blue-50 text-[#1a3a5c] px-2 py-0.5 rounded-full font-medium">
                    {stock.sector}
                  </span>
                  <div className="flex gap-4">
                    <span>매수 {formatNumber(stock.buyPrice)}</span>
                    <span className="font-semibold text-gray-700">현재 {formatNumber(stock.currentPrice)}</span>
                    <span>{stock.quantity}주</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-xs text-gray-400 text-center leading-relaxed">
          * 본 포트폴리오는 학습 목적의 모의 투자 내역이며, 투자 권유가 아닙니다. 모든 투자 결정에 대한 책임은 투자자 본인에게 있습니다.
        </p>
      </div>
    </div>
  );
}
