/* ============================================================
   Site content. Edit this file to update the site.

   - projects: the Selected work list, the plan drawings and
     the case study pages (work/<slug>/). Order = display order.
   - now:      the "Now" panel. Bump `updated` when you edit it.
   - sports:   the "Off the clock" panel (ranked).

   Every user-facing string has English (en), Japanese (ja)
   and Korean (ko) versions.
   ============================================================ */

window.SK = window.SK || {};

SK.updated = '2026-12';

SK.projects = [
  {
    slug: 'haven-gateway',
    sheet: 'A-101',
    name: { en: 'Haven Gateway', ja: 'ヘイヴン・ゲートウェイ', ko: '헤이븐 게이트웨이' },
    location: { en: 'Ontario, CA', ja: 'カリフォルニア州オンタリオ', ko: '캘리포니아주 온타리오' },
    size: { en: '281,000 SF on 14 acres', ja: '敷地14エーカー・281,000平方フィート', ko: '14에이커 부지, 281,000평방피트' },
    type: { en: 'Class A industrial', ja: 'クラスA物流施設', ko: '클래스 A 물류센터' },
    role: { en: 'Ownership-side construction oversight', ja: 'オーナー側の建設監理', ko: '소유주 측 건설 관리' },
    summary: {
      en: 'Ownership-side construction oversight from tilt-up panels through tenant delivery on a Class A industrial distribution building, now bringing in $300K+ a month in lease revenue.',
      ja: 'クラスAの物流施設で、ティルトアップパネルの施工からテナント引き渡しまでをオーナー側として監理。現在、月30万ドル超の賃料収入を生んでいます。',
      ko: '클래스 A 물류센터에서 틸트업 패널 시공부터 임차인 인도까지 소유주 측 건설 관리를 맡았습니다. 지금은 매달 30만 달러 이상의 임대 수익을 내고 있습니다.'
    },
    did: {
      en: [
        'Represented ownership on site from tilt-up panels to tenant delivery.',
        'Tracked a 281,000 SF building on a 14-acre site through construction.',
        'Handed over a building that now leases for $300K+ a month.'
      ],
      ja: [
        'ティルトアップパネルからテナント引き渡しまで、現場でオーナーを代表。',
        '14エーカーの敷地に建つ281,000平方フィートの建物を、工事期間を通じて管理。',
        '現在、月30万ドル超の賃料を生む建物として引き渡し。'
      ],
      ko: [
        '틸트업 패널부터 임차인 인도까지 현장에서 소유주를 대리했습니다.',
        '14에이커 부지 위 281,000평방피트 건물을 공사 기간 내내 관리했습니다.',
        '현재 월 30만 달러 이상의 임대료를 내는 건물로 인도했습니다.'
      ]
    },
    stat: { value: '$300K+', label: { en: 'Monthly lease revenue', ja: '月間賃料収入', ko: '월 임대 수익' } }
  },
  {
    slug: 'hotel-automation',
    sheet: 'A-102',
    name: { en: 'Hotel Automation Pipeline', ja: 'ホテル自動化パイプライン', ko: '호텔 자동화 파이프라인' },
    location: { en: 'California, two markets', ja: 'カリフォルニア・2マーケット', ko: '캘리포니아, 2개 시장' },
    size: { en: '3 hotels, $50.5M+ YTD monitored', ja: '3ホテル・年初来5,050万ドル超をモニタリング', ko: '호텔 3곳, 연누계 5,050만 달러 이상 모니터링' },
    type: { en: 'AI and proptech', ja: 'AI・プロップテック', ko: 'AI, 프롭테크' },
    role: { en: 'Architect and builder', ja: '設計・開発', ko: '설계 및 개발' },
    summary: {
      en: 'A multi-agent automation system built on n8n, Python and LLM APIs. It replaced four manual daily workflows across a three-property, two-market hotel portfolio and keeps $50.5M+ in year-to-date performance on dashboards that update themselves.',
      ja: 'n8n、Python、LLM APIで構築したマルチエージェント自動化システム。2マーケット・3物件のホテルポートフォリオで毎日の手作業4つを置き換え、年初来5,050万ドル超の実績を自動更新ダッシュボードで可視化しています。',
      ko: 'n8n, Python, LLM API로 만든 멀티 에이전트 자동화 시스템입니다. 2개 시장, 3개 호텔 포트폴리오에서 매일 반복되던 수작업 4가지를 대체했고, 연누계 5,050만 달러 이상의 실적을 스스로 갱신되는 대시보드로 보여줍니다.'
    },
    did: {
      en: [
        'Designed a multi-agent architecture on n8n, Python and LLM APIs.',
        'Retired four manual daily workflows across three hotels.',
        'Recovered 400+ labor hours a year.'
      ],
      ja: [
        'n8n、Python、LLM APIによるマルチエージェント構成を設計。',
        '3ホテルで毎日の手作業4つを廃止。',
        '年間400時間超の作業時間を削減。'
      ],
      ko: [
        'n8n, Python, LLM API 기반 멀티 에이전트 구조를 설계했습니다.',
        '호텔 3곳에서 매일 하던 수작업 4가지를 없앴습니다.',
        '연간 400시간 이상의 업무 시간을 줄였습니다.'
      ]
    },
    stat: { value: '400+', label: { en: 'Hours a year recovered', ja: '年間の削減時間', ko: '연간 절감 시간' } }
  },
  {
    slug: 'rincon',
    sheet: 'A-103',
    name: { en: 'The Rincon Mixed-Use Campus', ja: 'ザ・リンコン複合開発キャンパス', ko: '더 린콘 복합용도 캠퍼스' },
    location: { en: 'Chino Hills, CA', ja: 'カリフォルニア州チノヒルズ', ko: '캘리포니아주 치노힐스' },
    size: { en: '201,304 SF, 235 keys', ja: '201,304平方フィート・235室', ko: '201,304평방피트, 객실 235실' },
    type: { en: 'Hotel, medical, retail', ja: 'ホテル・医療・商業', ko: '호텔, 의료, 리테일' },
    role: { en: 'Ownership-side operations', ja: 'オーナー側オペレーション', ko: '소유주 측 운영' },
    summary: {
      en: 'Ownership-side operations and asset management across a dual-branded hotel campus, medical office, and multi-tenant retail development.',
      ja: 'デュアルブランドのホテル・キャンパス、メディカルオフィス、マルチテナント商業施設からなる複合開発で、オーナー側のオペレーションとアセットマネジメントを担当。',
      ko: '듀얼 브랜드 호텔 캠퍼스, 메디컬 오피스, 다중 임차인 리테일로 이뤄진 복합 개발에서 소유주 측 운영과 자산관리를 맡았습니다.'
    },
    did: {
      en: [
        'Asset management across three uses on one campus: two hotel brands, medical office and multi-tenant retail.',
        'Ownership-side operations for 235 hotel keys within 201,304 SF of development.'
      ],
      ja: [
        'ひとつのキャンパス内の3つの用途、2つのホテルブランド、メディカルオフィス、マルチテナント商業のアセットマネジメント。',
        '201,304平方フィートの開発内、235室のホテルにおけるオーナー側オペレーション。'
      ],
      ko: [
        '한 캠퍼스 안의 세 가지 용도, 즉 두 개의 호텔 브랜드, 메디컬 오피스, 다중 임차인 리테일의 자산관리.',
        '201,304평방피트 개발 내 호텔 객실 235실의 소유주 측 운영.'
      ]
    },
    stat: { value: '235', label: { en: 'Hotel keys', ja: '客室数', ko: '호텔 객실 수' } }
  },
  {
    slug: 'ev-charging',
    sheet: 'A-104',
    name: { en: 'EV Charging Infrastructure Program', ja: 'EV充電インフラ・プログラム', ko: 'EV 충전 인프라 프로그램' },
    location: { en: 'Southern California', ja: '南カリフォルニア', ko: '남부 캘리포니아' },
    size: { en: '6 chargers across 3 properties', ja: '3物件・充電器6基', ko: '자산 3곳, 충전기 6기' },
    type: { en: 'Capital project', ja: '設備投資プロジェクト', ko: '자본 투자 프로젝트' },
    role: { en: 'Project lead, end to end', ja: 'プロジェクト責任者(一貫担当)', ko: '프로젝트 총괄(전 과정)' },
    summary: {
      en: 'Independently managed EV charger installation across three commercial properties, end to end, and secured $120,000 in SCE rebate funding. The firm had never done it before.',
      ja: '3つの商業物件へのEV充電器設置を一人で最初から最後まで管理し、SCEのリベート12万ドルを獲得。社内に前例のない取り組みでした。',
      ko: '상업용 자산 3곳의 EV 충전기 설치를 처음부터 끝까지 혼자 관리하고, SCE 리베이트 12만 달러를 확보했습니다. 회사에 전례가 없던 일이었습니다.'
    },
    did: {
      en: [
        'Ran the program alone, from planning to installation.',
        'Secured $120,000 in Southern California Edison rebate funding.',
        'Set the playbook for a kind of project the firm had never run.'
      ],
      ja: [
        '計画から設置まで、プログラムを単独で推進。',
        '南カリフォルニア・エジソン(SCE)から12万ドルのリベートを獲得。',
        '社内で前例のなかった種類のプロジェクトの進め方を確立。'
      ],
      ko: [
        '계획부터 설치까지 프로그램을 단독으로 진행했습니다.',
        '남부 캘리포니아 에디슨(SCE)으로부터 12만 달러의 리베이트를 확보했습니다.',
        '회사가 한 번도 해본 적 없는 유형의 프로젝트에 대한 진행 방식을 만들었습니다.'
      ]
    },
    stat: { value: '$120K', label: { en: 'Rebate funding secured', ja: '獲得したリベート', ko: '확보한 리베이트' } }
  },
  {
    slug: 'el-prado',
    sheet: 'A-105',
    name: { en: 'El Prado Golf Courses', ja: 'エル・プラド・ゴルフコース', ko: '엘 프라도 골프 코스' },
    location: { en: 'Chino, CA', ja: 'カリフォルニア州チノ', ko: '캘리포니아주 치노' },
    size: { en: '36 holes on 314 acres', ja: '314エーカー・36ホール', ko: '314에이커, 36홀' },
    type: { en: 'Recreation and hospitality', ja: 'レクリエーション・ホスピタリティ', ko: '레저, 호스피탈리티' },
    role: { en: 'Financial analysis and strategy', ja: '財務分析・戦略', ko: '재무 분석 및 전략' },
    summary: {
      en: 'Ownership-side financial analysis, competitive benchmarking, and operational strategy for a 36-hole public golf facility on 314 acres.',
      ja: '314エーカー、36ホールのパブリックゴルフ施設で、オーナー側の財務分析、競合ベンチマーク、運営戦略を担当。',
      ko: '314에이커 부지의 36홀 퍼블릭 골프 시설에서 소유주 측 재무 분석, 경쟁 벤치마킹, 운영 전략을 맡았습니다.'
    },
    did: {
      en: [
        'Built the financial analysis for ownership.',
        'Benchmarked the facility against competing courses.',
        'Shaped operational strategy for 36 public holes.'
      ],
      ja: [
        'オーナー向けの財務分析を作成。',
        '競合コースとのベンチマークを実施。',
        '36ホールのパブリック施設の運営戦略を立案。'
      ],
      ko: [
        '소유주를 위한 재무 분석을 만들었습니다.',
        '경쟁 코스와 시설을 벤치마킹했습니다.',
        '36홀 퍼블릭 시설의 운영 전략을 세웠습니다.'
      ]
    },
    stat: { value: '314', label: { en: 'Acres', ja: 'エーカー', ko: '에이커' } }
  },
  {
    slug: 'hacienda-heights',
    sheet: 'A-106',
    name: { en: 'Hacienda Heights Office Renovation', ja: 'ハシエンダハイツ・オフィス改修', ko: '하시엔다 하이츠 오피스 리노베이션' },
    location: { en: 'Hacienda Heights, CA', ja: 'カリフォルニア州ハシエンダハイツ', ko: '캘리포니아주 하시엔다 하이츠' },
    size: { en: '36,045 SF', ja: '36,045平方フィート', ko: '36,045평방피트' },
    type: { en: 'Office, value-add', ja: 'オフィス・バリューアド', ko: '오피스, 밸류애드' },
    role: { en: 'Owner\'s representative', ja: 'オーナー代理人', ko: '소유주 대리인' },
    summary: {
      en: 'Owner\'s representative for a commercial office gut renovation and condo conversion, with bid procurement across 10+ trade categories, documented in OpenSpace 360°.',
      ja: '商業オフィスのスケルトン改修と区分所有化で、オーナー代理人を担当。10以上の工種で入札を取りまとめ、OpenSpace 360°で記録しました。',
      ko: '상업용 오피스의 전면 리노베이션과 구분소유 전환에서 소유주 대리인을 맡았습니다. 10개 이상 공종의 입찰을 진행하고, OpenSpace 360°로 기록했습니다.'
    },
    did: {
      en: [
        'Represented ownership through a full gut renovation and condo conversion.',
        'Ran bid procurement across more than 10 trade categories.',
        'Documented the job site in OpenSpace 360°.'
      ],
      ja: [
        'スケルトン改修から区分所有化まで、オーナーを代表して推進。',
        '10以上の工種にわたる入札を取りまとめ。',
        '現場をOpenSpace 360°で記録。'
      ],
      ko: [
        '전면 리노베이션부터 구분소유 전환까지 소유주를 대리했습니다.',
        '10개 이상 공종에 걸친 입찰을 진행했습니다.',
        '현장을 OpenSpace 360°로 기록했습니다.'
      ]
    },
    stat: { value: '10+', label: { en: 'Trade categories bid', ja: '入札した工種', ko: '입찰한 공종' } }
  },
  {
    slug: 'lic-venue',
    sheet: 'A-107',
    name: { en: 'Long Island City Entertainment Venue', ja: 'ロングアイランドシティ・エンターテインメント施設', ko: '롱아일랜드시티 엔터테인먼트 시설' },
    location: { en: 'Long Island City, NY', ja: 'ニューヨーク州ロングアイランドシティ', ko: '뉴욕주 롱아일랜드시티' },
    size: { en: 'Large-format venue', ja: '大型施設', ko: '대형 시설' },
    type: { en: 'Entertainment, food and beverage', ja: 'エンターテインメント・飲食', ko: '엔터테인먼트, F&B' },
    role: { en: 'Opening and early operations', ja: '開業・初期運営', ko: '개업 및 초기 운영' },
    summary: {
      en: 'Ownership-side grand opening coordination and early operations management for a large-format KTV and food and beverage venue.',
      ja: '大型カラオケ(KTV)・飲食施設で、オーナー側としてグランドオープンの調整と開業初期の運営管理を担当。',
      ko: '대형 노래방(KTV)과 F&B 시설에서 소유주 측으로 그랜드 오픈 조율과 개업 초기 운영 관리를 맡았습니다.'
    },
    did: {
      en: [
        'Coordinated the grand opening for ownership.',
        'Managed early operations while the venue found its rhythm.'
      ],
      ja: [
        'オーナー側としてグランドオープンを調整。',
        '軌道に乗るまでの初期運営を管理。'
      ],
      ko: [
        '소유주 측에서 그랜드 오픈을 조율했습니다.',
        '시설이 자리를 잡을 때까지 초기 운영을 관리했습니다.'
      ]
    },
    stat: null
  }
];

/* "Now" panel: what you're focused on right now. Keep it short and current. */
SK.now = [
  {
    en: 'Running ownership-side operations across a hotel, industrial and golf portfolio in California and New York.',
    ja: 'カリフォルニアとニューヨークで、ホテル・物流施設・ゴルフ場のオーナー側オペレーションを担当。',
    ko: '캘리포니아와 뉴욕에서 호텔, 물류, 골프장 포트폴리오의 소유주 측 운영을 맡고 있습니다.'
  },
  {
    en: 'Extending the hotel automation pipeline: more agents, fewer spreadsheets.',
    ja: 'ホテル自動化パイプラインを拡張中。エージェントを増やし、スプレッドシートを減らす。',
    ko: '호텔 자동화 파이프라인을 확장 중입니다. 에이전트는 늘리고, 스프레드시트는 줄이고.'
  },
  {
    en: 'Underwriting new acquisitions.',
    ja: '新規取得案件のアンダーライティング。',
    ko: '신규 매입 건 언더라이팅.'
  },
  {
    en: 'Keeping the handicap under 10.',
    ja: 'ハンディキャップを10未満にキープ。',
    ko: '핸디캡 10 미만 유지 중.'
  }
];

/* "Off the clock": ranked, first = favorite. */
SK.sports = [
  { name: { en: 'Soccer', ja: 'サッカー', ko: '축구' }, note: { en: 'The first love. Still above everything else.', ja: '最初に好きになったもの。今でも何より特別。', ko: '첫사랑. 지금도 무엇보다 특별합니다.' } },
  { name: { en: 'Golf', ja: 'ゴルフ', ko: '골프' }, note: { en: 'Pelican Hill, Newport Beach.', ja: 'ニューポートビーチのペリカンヒル。', ko: '뉴포트비치의 펠리컨 힐.' } },
  { name: { en: 'Tennis', ja: 'テニス', ko: '테니스' }, note: { en: 'In the rotation.', ja: '最近のローテーションに。', ko: '요즘 자주 칩니다.' } },
  { name: { en: 'Basketball', ja: 'バスケットボール', ko: '농구' }, note: { en: 'Always down to run.', ja: '誘われたらいつでも。', ko: '불러만 주면 언제든.' } }
];

SK.golf = { handicap: '9.6', course: { en: 'Pelican Hill', ja: 'ペリカンヒル', ko: '펠리컨 힐' }, place: { en: 'Newport Beach, CA', ja: 'カリフォルニア州ニューポートビーチ', ko: '캘리포니아주 뉴포트비치' } };
