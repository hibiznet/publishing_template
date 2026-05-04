window.PUBLISHING_VIEWER_CONFIG = {
  projectTitle: '고객사 시스템 화면 퍼블리싱 샘플',
  projectSubtitle: '좌측 메뉴에서 화면을 선택하면 우측에 표시됩니다.',
  defaultMode: 'desktop',
  modes: {
    desktop: { label: 'PC', width: 1440, height: 900 },
    tablet: { label: 'Tablet', width: 820, height: 1180 },
    mobile: { label: 'Mobile', width: 390, height: 844 },
    fit: { label: '맞춤' },
    original: { label: '원본' }
  },
  pages: [
    {
      title: '01. 로그인',
      file: 'pages/01-login.html',
      group: '공통',
      width: 1440,
      height: 900
    },
    {
      title: '02. 대시보드',
      file: 'pages/02-dashboard.html',
      group: '메인',
      width: 1440,
      height: 900
    },
    {
      title: '03. 모바일 메인',
      file: 'pages/03-mobile-main.html',
      group: '모바일',
      width: 390,
      height: 844
    }
  ]
};
