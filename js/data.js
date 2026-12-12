/* ============================================================
   Site content. Edit this file to update the site.

   - projects: the Selected work list, the plan drawings and
     the case study pages (work/<slug>/). Order = display order.
   - now:      the "Now" panel. Bump `updated` when you edit it.
   - sports:   the "Off the clock" panel (ranked).

   Every user-facing string has an English (en) and Japanese
   (ja) version.
   ============================================================ */

window.SK = window.SK || {};

SK.updated = '2026-12';

SK.projects = [
  {
    slug: 'haven-gateway',
    sheet: 'A-101',
    name: { en: 'Haven Gateway', ja: 'ヘイヴン・ゲートウェイ' },
    location: { en: 'Ontario, CA', ja: 'カリフォルニア州オンタリオ' },
    size: { en: '281,000 SF on 14 acres', ja: '敷地14エーカー・281,000平方フィート' },
    type: { en: 'Class A industrial', ja: 'クラスA物流施設' },
    role: { en: 'Ownership-side construction oversight', ja: 'オーナー側の建設監理' },
    summary: {
      en: 'Ownership-side construction oversight from tilt-up panels through tenant delivery on a Class A industrial distribution building, now bringing in $300K+ a month in lease revenue.',
      ja: 'クラスAの物流施設で、ティルトアップパネルの施工からテナント引き渡しまでをオーナー側として監理。現在、月30万ドル超の賃料収入を生んでいます。'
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
      ]
    },
    stat: { value: '$300K+', label: { en: 'Monthly lease revenue', ja: '月間賃料収入' } }
  },
  {
    slug: 'hotel-automation',
    sheet: 'A-102',
    name: { en: 'Hotel Automation Pipeline', ja: 'ホテル自動化パイプライン' },
    location: { en: 'California, two markets', ja: 'カリフォルニア・2マーケット' },
    size: { en: '3 hotels, $50.5M+ YTD monitored', ja: '3ホテル・年初来5,050万ドル超をモニタリング' },
    type: { en: 'AI and proptech', ja: 'AI・プロップテック' },
    role: { en: 'Architect and builder', ja: '設計・開発' },
    summary: {
      en: 'A multi-agent automation system built on n8n, Python and LLM APIs. It replaced four manual daily workflows across a three-property, two-market hotel portfolio and keeps $50.5M+ in year-to-date performance on dashboards that update themselves.',
      ja: 'n8n、Python、LLM APIで構築したマルチエージェント自動化システム。2マーケット・3物件のホテルポートフォリオで毎日の手作業4つを置き換え、年初来5,050万ドル超の実績を自動更新ダッシュボードで可視化しています。'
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
      ]
    },
    stat: { value: '400+', label: { en: 'Hours a year recovered', ja: '年間の削減時間' } }
  },
  {
    slug: 'rincon',
    sheet: 'A-103',
    name: { en: 'The Rincon Mixed-Use Campus', ja: 'ザ・リンコン複合開発キャンパス' },
    location: { en: 'Chino Hills, CA', ja: 'カリフォルニア州チノヒルズ' },
    size: { en: '201,304 SF, 235 keys', ja: '201,304平方フィート・235室' },
    type: { en: 'Hotel, medical, retail', ja: 'ホテル・医療・商業' },
    role: { en: 'Ownership-side operations', ja: 'オーナー側オペレーション' },
    summary: {
      en: 'Ownership-side operations and asset management across a dual-branded hotel campus, medical office, and multi-tenant retail development.',
      ja: 'デュアルブランドのホテル・キャンパス、メディカルオフィス、マルチテナント商業施設からなる複合開発で、オーナー側のオペレーションとアセットマネジメントを担当。'
    },
    did: {
      en: [
        'Asset management across three uses on one campus: two hotel brands, medical office and multi-tenant retail.',
        'Ownership-side operations for 235 hotel keys within 201,304 SF of development.'
      ],
      ja: [
        'ひとつのキャンパス内の3つの用途、2つのホテルブランド、メディカルオフィス、マルチテナント商業のアセットマネジメント。',
        '201,304平方フィートの開発内、235室のホテルにおけるオーナー側オペレーション。'
      ]
    },
    stat: { value: '235', label: { en: 'Hotel keys', ja: '客室数' } }
  },
  {
    slug: 'ev-charging',
    sheet: 'A-104',
    name: { en: 'EV Charging Infrastructure Program', ja: 'EV充電インフラ・プログラム' },
    location: { en: 'Southern California', ja: '南カリフォルニア' },
    size: { en: '6 chargers across 3 properties', ja: '3物件・充電器6基' },
    type: { en: 'Capital project', ja: '設備投資プロジェクト' },
    role: { en: 'Project lead, end to end', ja: 'プロジェクト責任者(一貫担当)' },
    summary: {
      en: 'Independently managed EV charger installation across three commercial properties, end to end, and secured $120,000 in SCE rebate funding. The firm had never done it before.',
      ja: '3つの商業物件へのEV充電器設置を一人で最初から最後まで管理し、SCEのリベート12万ドルを獲得。社内に前例のない取り組みでした。'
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
      ]
    },
    stat: { value: '$120K', label: { en: 'Rebate funding secured', ja: '獲得したリベート' } }
  },
  {
    slug: 'el-prado',
    sheet: 'A-105',
    name: { en: 'El Prado Golf Courses', ja: 'エル・プラド・ゴルフコース' },
    location: { en: 'Chino, CA', ja: 'カリフォルニア州チノ' },
    size: { en: '36 holes on 314 acres', ja: '314エーカー・36ホール' },
    type: { en: 'Recreation and hospitality', ja: 'レクリエーション・ホスピタリティ' },
    role: { en: 'Financial analysis and strategy', ja: '財務分析・戦略' },
    summary: {
      en: 'Ownership-side financial analysis, competitive benchmarking, and operational strategy for a 36-hole public golf facility on 314 acres.',
      ja: '314エーカー、36ホールのパブリックゴルフ施設で、オーナー側の財務分析、競合ベンチマーク、運営戦略を担当。'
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
      ]
    },
    stat: { value: '314', label: { en: 'Acres', ja: 'エーカー' } }
  },
  {
    slug: 'hacienda-heights',
    sheet: 'A-106',
    name: { en: 'Hacienda Heights Office Renovation', ja: 'ハシエンダハイツ・オフィス改修' },
    location: { en: 'Hacienda Heights, CA', ja: 'カリフォルニア州ハシエンダハイツ' },
    size: { en: '36,045 SF', ja: '36,045平方フィート' },
    type: { en: 'Office, value-add', ja: 'オフィス・バリューアド' },
    role: { en: "Owner's representative", ja: 'オーナー代理人' },
    summary: {
      en: "Owner's representative for a commercial office gut renovation and condo conversion, with bid procurement across 10+ trade categories, documented in OpenSpace 360°.",
      ja: '商業オフィスのスケルトン改修と区分所有化で、オーナー代理人を担当。10以上の工種で入札を取りまとめ、OpenSpace 360°で記録しました。'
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
      ]
    },
    stat: { value: '10+', label: { en: 'Trade categories bid', ja: '入札した工種' } }
  },
  {
    slug: 'lic-venue',
    sheet: 'A-107',
    name: { en: 'Long Island City Entertainment Venue', ja: 'ロングアイランドシティ・エンターテインメント施設' },
    location: { en: 'Long Island City, NY', ja: 'ニューヨーク州ロングアイランドシティ' },
    size: { en: 'Large-format venue', ja: '大型施設' },
    type: { en: 'Entertainment, food and beverage', ja: 'エンターテインメント・飲食' },
    role: { en: 'Opening and early operations', ja: '開業・初期運営' },
    summary: {
      en: 'Ownership-side grand opening coordination and early operations management for a large-format KTV and food and beverage venue.',
      ja: '大型カラオケ(KTV)・飲食施設で、オーナー側としてグランドオープンの調整と開業初期の運営管理を担当。'
    },
    did: {
      en: [
        'Coordinated the grand opening for ownership.',
        'Managed early operations while the venue found its rhythm.'
      ],
      ja: [
        'オーナー側としてグランドオープンを調整。',
        '軌道に乗るまでの初期運営を管理。'
      ]
    },
    stat: null
  }
];

/* "Now" panel: what you're focused on right now. Keep it short and current. */
SK.now = [
  {
    en: 'Running ownership-side operations across a hotel, industrial and golf portfolio in California and New York.',
    ja: 'カリフォルニアとニューヨークで、ホテル・物流施設・ゴルフ場のオーナー側オペレーションを担当。'
  },
  {
    en: 'Extending the hotel automation pipeline: more agents, fewer spreadsheets.',
    ja: 'ホテル自動化パイプラインを拡張中。エージェントを増やし、スプレッドシートを減らす。'
  },
  {
    en: 'Underwriting new acquisitions.',
    ja: '新規取得案件のアンダーライティング。'
  },
  {
    en: 'Keeping the handicap under 10.',
    ja: 'ハンディキャップを10未満にキープ。'
  }
];

/* "Off the clock": ranked, first = favorite. */
SK.sports = [
  { name: { en: 'Soccer', ja: 'サッカー' }, note: { en: 'The first love. Still above everything else.', ja: '最初に好きになったもの。今でも何より特別。' } },
  { name: { en: 'Golf', ja: 'ゴルフ' }, note: { en: 'Pelican Hill, Newport Beach.', ja: 'ニューポートビーチのペリカンヒル。' } },
  { name: { en: 'Tennis', ja: 'テニス' }, note: { en: 'In the rotation.', ja: '最近のローテーションに。' } },
  { name: { en: 'Basketball', ja: 'バスケットボール' }, note: { en: 'Always down to run.', ja: '誘われたらいつでも。' } }
];

SK.golf = { handicap: '9.6', course: { en: 'Pelican Hill', ja: 'ペリカンヒル' }, place: { en: 'Newport Beach, CA', ja: 'カリフォルニア州ニューポートビーチ' } };
