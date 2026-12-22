/* ============================================================
   Contact details. The only place they live.

   email:    the address the "Email me" / "Copy email" buttons use.
             Leave it empty and those buttons hide themselves.
   linkedin: full profile URL.
   ============================================================ */

window.SK = window.SK || {};

SK.config = {
  email: 'kammerman.sam@gmail.com',
  linkedin: 'https://www.linkedin.com/in/samuelkammerman/',
  // Hero/contact background: 'lantern', 'stipple', 'calm' or 'original'.
  // Preview any of them with ?bg=<name> in the address bar.
  background: 'lantern',
  // Gallery link in the top bar and the Menu. Set to true once there are
  // photos in gallery/media. The page itself (gallery.html) always exists.
  showGallery: false,
  // Résumé section (between Now and Contact) and its top-bar link.
  // Put each PDF at its `file` path. A file that isn't there yet stays
  // hidden; with none present, the section and its links hide too.
  downloads: [
    {
      file: 'assets/resumes/samuel-kammerman-resume-investments.pdf',
      saveAs: 'Samuel-Kammerman-Resume-Investments.pdf',
      updated: '2026-12',
      title: { en: 'Investments', ja: '投資', ko: '투자' },
      note: {
        en: 'Acquisition underwriting, pro formas, market research and diligence.',
        ja: '取得のアンダーライティング、プロフォーマ、市場調査、デューデリジェンス。',
        ko: '매입 언더라이팅, 프로포마, 시장 조사, 실사.'
      }
    },
    {
      file: 'assets/resumes/samuel-kammerman-resume-development.pdf',
      saveAs: 'Samuel-Kammerman-Resume-Development.pdf',
      updated: '2026-12',
      featured: true, // shown on its own; the rest sit in the dropdown
      title: { en: 'Development', ja: '開発', ko: '개발' },
      note: {
        en: 'Acquisitions, site diligence and owner-side delivery.',
        ja: '取得、用地のデューデリジェンス、オーナー側のプロジェクト推進。',
        ko: '매입, 부지 실사, 소유주 측 프로젝트 실행.'
      }
    },
    {
      file: 'assets/resumes/samuel-kammerman-resume-asset-management.pdf',
      saveAs: 'Samuel-Kammerman-Resume-Asset-Management.pdf',
      updated: '2026-12',
      title: { en: 'Asset Management', ja: 'アセットマネジメント', ko: '자산관리' },
      note: {
        en: 'Hotel performance, budgets, pacing and rent rolls.',
        ja: 'ホテルの実績、予算、ペース分析、レントロール。',
        ko: '호텔 실적, 예산, 페이스 분석, 렌트롤.'
      }
    },
    {
      file: 'assets/resumes/samuel-kammerman-resume-credit-financing.pdf',
      saveAs: 'Samuel-Kammerman-Resume-Credit-Financing.pdf',
      updated: '2026-12',
      title: { en: 'Credit and Financing', ja: 'クレジット・ファイナンス', ko: '크레딧 및 금융' },
      note: {
        en: 'Underwriting, pro formas, rent rolls and loan-request support.',
        ja: 'アンダーライティング、プロフォーマ、レントロール、融資申請のサポート。',
        ko: '언더라이팅, 프로포마, 렌트롤, 대출 신청 지원.'
      }
    },
    {
      file: 'assets/resumes/samuel-kammerman-resume-construction-capital-projects.pdf',
      saveAs: 'Samuel-Kammerman-Resume-Construction-Capital-Projects.pdf',
      updated: '2026-12',
      title: { en: 'Construction and Capital Projects', ja: '建設・設備投資プロジェクト', ko: '건설 및 설비 투자 프로젝트' },
      note: {
        en: 'Owner-side project delivery, diligence and contractor coordination.',
        ja: 'オーナー側のプロジェクト推進、デューデリジェンス、施工業者の調整。',
        ko: '소유주 측 프로젝트 실행, 실사, 시공사 조율.'
      }
    },
    {
      file: 'assets/resumes/samuel-kammerman-resume-ai-business-systems.pdf',
      saveAs: 'Samuel-Kammerman-Resume-AI-Business-Systems.pdf',
      updated: '2026-12',
      title: { en: 'AI and Business Systems', ja: 'AI・業務システム', ko: 'AI 및 비즈니스 시스템' },
      note: {
        en: 'Reporting agents, workflow design and hotel analytics.',
        ja: 'レポーティング・エージェント、ワークフロー設計、ホテル分析。',
        ko: '리포팅 에이전트, 워크플로 설계, 호텔 분석.'
      }
    },
    {
      file: 'assets/resumes/samuel-kammerman-resume-proptech-sales.pdf',
      saveAs: 'Samuel-Kammerman-Resume-PropTech-Sales.pdf',
      updated: '2026-12',
      title: { en: 'PropTech Sales', ja: 'プロップテック営業', ko: '프롭테크 세일즈' },
      note: {
        en: 'A property owner’s view, brought to real estate technology sales.',
        ja: '不動産オーナー側の視点を、不動産テックの営業に。',
        ko: '부동산 소유주의 시각을 프롭테크 세일즈로.'
      }
    }
  ]
};
