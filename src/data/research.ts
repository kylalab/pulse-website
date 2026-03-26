export type Research = {
  id: string;       // URL slug (영문 소문자·숫자·하이픈만 사용)
  title: string;    // 리포트 제목
  author: string;   // 작성자 이름
  date: string;     // 발간일 (예: '2026.03')
  tags: string[];   // 태그 목록
  description: string; // 리포트 간단 설명 (상세 페이지 본문)
  coverImage?: string; // 표지 이미지 경로 (없으면 플레이스홀더 표시)
  pdfFile?: string;    // PDF 파일명 또는 경로 (없으면 다운로드 섹션 숨김)
};

// 리서치를 추가할 때 이 배열에 항목을 추가하세요.
// 최신 순(위가 최신)으로 정렬하면 번호가 자동으로 내림차순 표시됩니다.
export const researchList: Research[] = [
  {
    id: '1',
    title: '테스트 파일입니다',
    author: '박지현',
    date: '2026.03',
    tags: ['테스트'],
    description: '테스트 파일입니다.',
  },
];
