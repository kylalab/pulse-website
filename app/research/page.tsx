'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { researchList } from '@/src/data/research';

const PAGE_SIZE = 10;

export default function ResearchPage() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return researchList;
    return researchList.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.author.toLowerCase().includes(q),
    );
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function handleSearch(value: string) {
    setQuery(value);
    setPage(1);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header — 디자인 유지 */}
      <div className="bg-[#1a3a5c] text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase">In-depth Analysis</span>
          <h1 className="text-4xl font-black mt-2 tracking-wide">Research</h1>
          <div className="w-16 h-1 bg-[#c9a84c] mt-4" />
          <p className="text-gray-300 mt-4 text-sm">
            PULSE 멤버들이 작성한 리서치 리포트 목록입니다.
          </p>
        </div>
      </div>

      {/* Board */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Search */}
        <div className="mb-6 flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
            <input
              type="text"
              placeholder="제목 또는 작성자 검색"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-[#1a3a5c] focus:ring-1 focus:ring-[#1a3a5c] transition-colors"
            />
          </div>
          <span className="text-xs text-gray-400 whitespace-nowrap">
            총 {filtered.length}편
          </span>
        </div>

        {/* Table */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">

          {/* Desktop table */}
          <table className="hidden sm:table w-full text-sm">
            <thead>
              <tr className="bg-[#1a3a5c] text-white text-xs uppercase tracking-wider">
                <th className="px-5 py-3.5 text-center w-14 whitespace-nowrap">번호</th>
                <th className="px-5 py-3.5 text-left">제목</th>
                <th className="px-5 py-3.5 text-center w-24">작성자</th>
                <th className="px-5 py-3.5 text-center w-28">발간일</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-20 text-center">
                    <EmptyState hasQuery={query.length > 0} />
                  </td>
                </tr>
              ) : (
                paginated.map((paper, idx) => {
                  const no = filtered.length - ((currentPage - 1) * PAGE_SIZE + idx);
                  return (
                    <tr key={paper.id} className="hover:bg-gray-50 transition-colors duration-100">
                      <td className="px-5 py-4 text-center text-gray-400 font-mono text-xs">{no}</td>
                      <td className="px-5 py-4">
                        <Link
                          href={`/research/${paper.id}`}
                          className="font-medium text-gray-800 hover:text-[#1a3a5c] hover:underline underline-offset-2 transition-colors"
                        >
                          {paper.title}
                        </Link>
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          {paper.tags.map((tag) => (
                            <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-center text-gray-600">{paper.author}</td>
                      <td className="px-5 py-4 text-center text-gray-400 text-xs">{paper.date}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>

          {/* Mobile list */}
          <div className="sm:hidden divide-y divide-gray-100">
            {paginated.length === 0 ? (
              <div className="py-20 text-center">
                <EmptyState hasQuery={query.length > 0} />
              </div>
            ) : (
              paginated.map((paper, idx) => {
                const no = filtered.length - ((currentPage - 1) * PAGE_SIZE + idx);
                return (
                  <Link
                    key={paper.id}
                    href={`/research/${paper.id}`}
                    className="block px-5 py-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] text-gray-400 font-mono">{no}</span>
                      <span className="text-[10px] text-gray-400">{paper.date}</span>
                      <span className="text-[10px] text-[#1a3a5c] font-semibold">{paper.author}</span>
                    </div>
                    <p className="text-sm font-medium text-gray-800 leading-snug">{paper.title}</p>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {paper.tags.map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-center gap-1">
            <PageButton onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </PageButton>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                  p === currentPage
                    ? 'bg-[#1a3a5c] text-white'
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                {p}
              </button>
            ))}

            <PageButton onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </PageButton>
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState({ hasQuery }: { hasQuery: boolean }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center">
        <svg className="w-7 h-7 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </div>
      <p className="text-gray-400 font-medium text-sm">
        {hasQuery ? '검색 결과가 없습니다.' : '등록된 리서치가 없습니다.'}
      </p>
      {!hasQuery && (
        <p className="text-gray-300 text-xs">첫 번째 리서치 리포트를 기다려주세요.</p>
      )}
    </div>
  );
}

function PageButton({
  onClick,
  disabled,
  children,
}: {
  onClick: () => void;
  disabled: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
    >
      {children}
    </button>
  );
}
