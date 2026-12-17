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
      file: 'assets/resumes/samuel-kammerman-resume-investments-development.pdf',
      saveAs: 'Samuel-Kammerman-Resume-Investments-Development.pdf',
      updated: '2026-09',
      title: { en: 'Investments and Development', ja: '投資・開発', ko: '투자 및 개발' },
      note: {
        en: 'Acquisitions, underwriting, asset management and development.',
        ja: '取得、アンダーライティング、アセットマネジメント、開発。',
        ko: '매입, 언더라이팅, 자산관리, 개발.'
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
    }
  ]
};
