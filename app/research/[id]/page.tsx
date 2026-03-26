import Link from 'next/link';
import { notFound } from 'next/navigation';
import { researchList } from '@/src/data/research';

export function generateStaticParams() {
  return researchList.map((r) => ({ id: r.id }));
}

export default function ResearchDetailPage({ params }: { params: { id: string } }) {
  const paper = researchList.find((r) => r.id === params.id);
  if (!paper) notFound();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#1a3a5c] text-white py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/research"
            className="inline-flex items-center gap-1.5 text-[#c9a84c] text-sm font-semibold mb-6 hover:opacity-75 transition-opacity"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            목록으로
          </Link>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {paper.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/10 text-gray-200 border border-white/20"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-black leading-tight mb-5">{paper.title}</h1>

          {/* Meta */}
          <div className="flex items-center gap-5 text-sm text-gray-300">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {paper.author}
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {paper.date}
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

        {/* Cover image */}
        <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-white">
          {paper.coverImage ? (
            <img
              src={paper.coverImage}
              alt={`${paper.title} 표지`}
              className="w-full object-cover max-h-[480px]"
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-64 bg-gray-50">
              <svg className="w-12 h-12 text-gray-200 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-gray-300 text-sm">표지 이미지 없음</p>
            </div>
          )}
        </div>

        {/* Description */}
        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
          <h2 className="text-xs font-semibold text-[#1a3a5c] uppercase tracking-widest mb-4">리포트 개요</h2>
          <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
            {paper.description}
          </div>
        </div>

        {/* PDF download */}
        {paper.pdfFile && (
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">첨부 파일</p>
                <p className="text-sm font-medium text-gray-700">{paper.pdfFile}</p>
              </div>
            </div>
            <a
              href={`/files/${paper.pdfFile}`}
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a3a5c] text-white text-sm font-semibold rounded-xl hover:bg-[#15304e] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              다운로드
            </a>
          </div>
        )}

        {/* Back button */}
        <div className="text-center pt-2">
          <Link
            href="/research"
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#1a3a5c] text-white text-sm font-semibold rounded-full hover:bg-[#15304e] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            목록으로 돌아가기
          </Link>
        </div>
      </div>
    </div>
  );
}
