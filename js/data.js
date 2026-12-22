/* ============================================================
   Site content. Edit this file to update the site.

   - projects: the Selected work list, the plan drawings and
     the case study pages (work/<slug>/). Order = display order.
   - now:      the "Now" panel. Bump `updated` when you edit it.
   - sports:   the "Off the clock" panel (ranked).

   Every user-facing string has English (en), Japanese (ja)
   and Korean (ko) versions.

   Public site: keep purchase prices, loan amounts, hotel revenue
   figures and tenant, guest and colleague names out of it.
   ============================================================ */

window.SK = window.SK || {};

SK.updated = '2026-12';

SK.projects = [
  {
    slug: 'brea-corporate-park',
    sheet: 'A-101',
    name: { en: 'Brea Corporate Park', ja: 'ブレア・コーポレート・パーク', ko: '브레아 코퍼릿 파크' },
    location: { en: 'Brea, CA', ja: 'カリフォルニア州ブレア', ko: '캘리포니아주 브레아' },
    size: { en: '7 buildings, 230,675 SF', ja: '7棟・230,675平方フィート', ko: '7개 동, 230,675평방피트' },
    type: { en: 'Office campus acquisition', ja: 'オフィスキャンパスの取得検討', ko: '오피스 캠퍼스 매입 검토' },
    role: { en: 'Underwriting and investment materials', ja: 'アンダーライティングと投資資料', ko: '언더라이팅 및 투자 자료' },
    summary: {
      en: 'Underwriting and investment materials for a proposed acquisition of a seven-building office campus, built around a plan to sell the buildings off one by one as office condos.',
      ja: '7棟からなるオフィスキャンパスの取得検討で、アンダーライティングと投資資料を担当。建物を1棟ずつオフィス区分として売却する事業計画を前提に組み立てました。',
      ko: '7개 동으로 이뤄진 오피스 캠퍼스 매입 검토에서 언더라이팅과 투자 자료를 맡았습니다. 건물을 한 동씩 오피스 구분소유로 매각하는 계획을 전제로 구성했습니다.'
    },
    did: {
      en: [
        'Prepared and revised the investment presentation for the proposed acquisition.',
        'Tested pricing, unit size and absorption for the condo sell-down against 99 lease records and 75 sales records.',
        'Reconciled 60 suites against 42 in-place tenants so the rent roll matched the business plan.',
        'Scoped the property condition assessment so schedules and costs broke out building by building, matching the individual sales.'
      ],
      ja: [
        '取得提案の投資プレゼン資料を作成し、改訂を重ねました。',
        '区分売却を前提に、賃貸記録99件と売買記録75件で価格、区画面積、消化ペースを検証。',
        '60区画と入居中テナント42社を突き合わせ、レントロールと事業計画を一致させました。',
        '建物状況調査の範囲を設定し、スケジュールと費用が棟ごとに分かれるようにして個別売却に合わせました。'
      ],
      ko: [
        '매입 제안용 투자 프레젠테이션을 작성하고 여러 차례 수정했습니다.',
        '구분 매각을 전제로 임대 기록 99건과 매매 기록 75건을 바탕으로 가격, 호실 면적, 흡수 속도를 검증했습니다.',
        '60개 호실과 입주 중인 임차인 42곳을 대조해 렌트롤과 사업 계획을 맞췄습니다.',
        '건물 상태 조사 범위를 정해 일정과 비용이 동별로 나뉘도록 해 개별 매각 계획에 맞췄습니다.'
      ]
    },
    stat: { value: '230,675', label: { en: 'Square feet analyzed, building by building', ja: '棟ごとに分析した面積(平方フィート)', ko: '동별로 분석한 면적(평방피트)' } }
  },
  {
    slug: 'site-diligence',
    sheet: 'A-102',
    name: { en: 'Site Diligence and Feasibility', ja: '用地デューデリジェンスと事業性調査', ko: '부지 실사 및 사업성 검토' },
    location: { en: 'Hollister, Pasadena and Ontario, CA', ja: 'カリフォルニア州ホリスター、パサデナ、オンタリオ', ko: '캘리포니아주 홀리스터, 패서디나, 온타리오' },
    size: { en: '3 sites', ja: '3用地', ko: '부지 3곳' },
    type: { en: 'Land, affordable housing, appraisal', ja: '土地・アフォーダブル住宅・鑑定', ko: '토지, 저렴주택, 감정평가' },
    role: { en: 'Diligence coordination and feasibility research', ja: 'デューデリジェンスの調整と事業性調査', ko: '실사 조율 및 사업성 조사' },
    summary: {
      en: 'The early work that decides whether a site is worth pursuing: environmental and survey procurement, zoning and city research, affordable-housing funding, and appraisal review.',
      ja: 'その用地を追うべきかを決める初期段階の仕事。環境調査や測量の手配、ゾーニングと行政の調査、アフォーダブル住宅の資金スキーム、鑑定書のレビューまで。',
      ko: '그 부지를 계속 추진할지 결정하는 초기 단계의 일입니다. 환경 조사와 측량 발주, 용도지역과 시청 조사, 저렴주택 자금 구조, 감정평가 검토까지 맡았습니다.'
    },
    did: {
      en: [
        'Hollister: solicited Phase I environmental and ALTA survey proposals, built the escrow and diligence schedule, and recorded city input on access, height, airport limits and density.',
        'Pasadena: called the county housing agency to clarify a 500-foot freeway restriction, then identified 23 entitled units outside the buffer as a possible separate phase.',
        'Pasadena: worked with a tax-credit consultant on a possible conversion to affordable housing, researching TCAC scoring, project-based vouchers and cost benchmarks.',
        "Ontario: summarized an appraisal's valuation logic, comparables, zoning and material issues for leadership. My manager signed off on it."
      ],
      ja: [
        'ホリスター:フェーズI環境調査とALTA測量の見積を取り、エスクローとデューデリジェンスの工程表を作成。アクセス、高さ、空港制限、密度について市の見解を記録しました。',
        'パサデナ:郡の住宅局に問い合わせて高速道路から500フィートの制限を確認し、その範囲外にある許認可済み23戸を別フェーズの候補として特定しました。',
        'パサデナ:アフォーダブル住宅への転換を想定し、税額控除のコンサルタントとともにTCACの評点、プロジェクト型バウチャー、コスト水準を調査。',
        'オンタリオ:鑑定書の評価ロジック、比較事例、ゾーニング、重要事項を経営陣向けに要約し、上長の承認を得ました。'
      ],
      ko: [
        '홀리스터: 1단계 환경 조사와 ALTA 측량 견적을 받고, 에스크로와 실사 일정표를 만들었습니다. 진입로, 높이, 공항 제한, 밀도에 대한 시의 의견도 기록했습니다.',
        '패서디나: 카운티 주택청에 문의해 고속도로 500피트 제한을 확인하고, 그 범위 밖에 있는 인허가 완료 23세대를 별도 단계 후보로 찾아냈습니다.',
        '패서디나: 저렴주택 전환을 염두에 두고 세액공제 컨설턴트와 함께 TCAC 평가 점수, 프로젝트 기반 바우처, 비용 기준을 조사했습니다.',
        '온타리오: 감정평가서의 평가 논리, 비교 사례, 용도지역, 주요 사항을 경영진용으로 요약했고 상사의 승인을 받았습니다.'
      ]
    },
    stat: { value: '23', label: { en: 'Entitled units found outside a freeway buffer', ja: '高速道路の制限範囲外で見つけた許認可済み住戸', ko: '고속도로 제한 범위 밖에서 찾은 인허가 세대' } }
  },
  {
    slug: 'pickleball',
    sheet: 'A-103',
    name: { en: 'Indoor Pickleball Underwriting', ja: '屋内ピックルボール施設の事業性分析', ko: '실내 피클볼 시설 언더라이팅' },
    location: { en: 'Santa Clarita, CA', ja: 'カリフォルニア州サンタクラリタ', ko: '캘리포니아주 샌타클래리타' },
    size: { en: '7 courts, about 25,000 SF', ja: '7コート・約25,000平方フィート', ko: '코트 7면, 약 25,000평방피트' },
    type: { en: 'Sports, adaptive reuse', ja: 'スポーツ施設・用途転換', ko: '스포츠 시설, 용도 전환' },
    role: { en: 'Revenue model and feasibility', ja: '収益モデルと事業性検討', ko: '수익 모델 및 사업성 검토' },
    summary: {
      en: 'A revenue model built from real booking data, and feasibility for turning an existing building into a seven-court indoor pickleball facility. The sports side of the job.',
      ja: '実際の予約データから組んだ収益モデルと、既存建物を7コートの屋内ピックルボール施設に転換する事業性検討。仕事の中のスポーツの部分です。',
      ko: '실제 예약 데이터로 만든 수익 모델과, 기존 건물을 코트 7면짜리 실내 피클볼 시설로 바꾸는 사업성 검토입니다. 일 속의 스포츠 파트죠.'
    },
    did: {
      en: [
        'Had day-level booking data restructured into session records, then delivered a 12-tab workbook covering 49 days: occupancy, player summaries, pricing, membership scenarios and validation.',
        'Caught a misleading utilization ratio (1.66) that mixed people with court-hours, and replaced it with time-weighted player-hours: about 4.3 players per occupied court.',
        'Coordinated layouts, contractor walkthroughs and an operator review for the seven-court conversion, keeping structural columns where possible.'
      ],
      ja: [
        '日単位の予約データをセッション単位に組み直させ、49日分をカバーする12タブのワークブックを納品。稼働率、プレーヤー集計、価格、会員シナリオ、検証まで。',
        '人数とコート時間を混同した誤解を招く稼働指標(1.66)を見つけ、時間加重のプレーヤー時間に置き換えました。稼働中のコート1面あたり約4.3人です。',
        '7コートへの転換に向けて、レイアウト、施工業者の現地確認、運営者による評価を調整。構造柱はできる限り残す方針で進めました。'
      ],
      ko: [
        '일 단위 예약 데이터를 세션 단위로 재구성하게 한 뒤, 49일 치를 담은 12개 탭짜리 워크북을 전달했습니다. 가동률, 이용자 집계, 가격, 회원 시나리오, 검증까지 포함했습니다.',
        '인원과 코트 사용 시간을 섞어 오해를 부르던 가동 지표(1.66)를 잡아내고, 시간 가중 이용자 시간으로 바꿨습니다. 사용 중인 코트 1면당 약 4.3명입니다.',
        '코트 7면 전환을 위해 배치안, 시공사 현장 점검, 운영사 검토를 조율했습니다. 구조 기둥은 가능한 한 살리는 방향으로 진행했습니다.'
      ]
    },
    stat: { value: '4.3', label: { en: 'Players per occupied court, corrected from 1.66', ja: '稼働中のコート1面あたりの人数(1.66から修正)', ko: '사용 중인 코트 1면당 인원(1.66에서 수정)' } }
  },
  {
    slug: 'el-prado',
    sheet: 'A-104',
    name: { en: 'El Prado Golf Courses', ja: 'エル・プラド・ゴルフコース', ko: '엘 프라도 골프 코스' },
    location: { en: 'Chino, CA', ja: 'カリフォルニア州チノ', ko: '캘리포니아주 치노' },
    size: { en: '36 holes on 314 acres', ja: '314エーカー・36ホール', ko: '314에이커, 36홀' },
    type: { en: 'Recreation and hospitality', ja: 'レクリエーション・ホスピタリティ', ko: '레저, 호스피탈리티' },
    role: { en: 'Financial analysis and strategy', ja: '財務分析と戦略', ko: '재무 분석 및 전략' },
    summary: {
      en: 'Ownership-side financial analysis, competitive benchmarking, and operational strategy for a 36-hole public golf facility on 314 acres.',
      ja: '314エーカーに36ホールを持つパブリックゴルフ場で、オーナー側の財務分析、競合ベンチマーク、運営戦略を担当。',
      ko: '314에이커 부지에 36홀을 갖춘 퍼블릭 골프장에서 소유주 측 재무 분석, 경쟁 벤치마킹, 운영 전략을 맡았습니다.'
    },
    did: {
      en: [
        'Built the financial analysis for ownership.',
        'Benchmarked the facility against competing courses.',
        'Shaped operational strategy for 36 public holes.',
        'Looked into drone mapping for the topography of the site.'
      ],
      ja: [
        'オーナー向けの財務分析を作成。',
        '周辺の競合コースとベンチマーク比較。',
        'パブリック36ホールの運営戦略を立案。',
        '敷地の地形把握のため、ドローン測量の導入を検討。'
      ],
      ko: [
        '소유주를 위한 재무 분석을 만들었습니다.',
        '경쟁 코스와 벤치마킹했습니다.',
        '퍼블릭 36홀의 운영 전략을 세웠습니다.',
        '부지 지형 파악을 위해 드론 측량 도입을 검토했습니다.'
      ]
    },
    stat: { value: '314', label: { en: 'Acres', ja: 'エーカー', ko: '에이커' } }
  },
  {
    slug: 'hotel-automation',
    sheet: 'A-105',
    name: { en: 'Hotel Performance and Automation', ja: 'ホテルの収益分析と自動化', ko: '호텔 실적 분석 및 자동화' },
    location: { en: 'California', ja: 'カリフォルニア', ko: '캘리포니아' },
    size: { en: '3 branded hotels, 325 rooms', ja: 'ブランドホテル3軒・325室', ko: '브랜드 호텔 3곳, 325실' },
    type: { en: 'Hospitality asset management', ja: 'ホテル・アセットマネジメント', ko: '호텔 자산관리' },
    role: { en: 'Ownership-side analysis and AI-assisted reporting', ja: 'オーナー側の分析とAIを使ったレポーティング', ko: '소유주 측 분석 및 AI 기반 리포팅' },
    summary: {
      en: 'Ownership-side analysis for three branded hotels, plus the AI workflows built with Claude and ChatGPT that keep daily performance, pricing and competitor reporting running without anyone rebuilding spreadsheets.',
      ja: 'ブランドホテル3軒のオーナー側分析と、ClaudeとChatGPTで組んだAIワークフロー。日々の実績、価格、競合のレポートが、誰かが毎回スプレッドシートを作り直さなくても回るようにしています。',
      ko: '브랜드 호텔 3곳의 소유주 측 분석과, Claude와 ChatGPT로 만든 AI 워크플로입니다. 매일의 실적, 가격, 경쟁사 리포트가 누가 매번 스프레드시트를 새로 만들지 않아도 돌아가게 했습니다.'
    },
    did: {
      en: [
        'Designed a fixed-cohort study of cancellations across the three hotels, directed analysts on the reservation data, and worked with sales teams to explain what was lost.',
        'Ran 12 hotel-period booking-pace comparisons that separated early pace from final revenue, so a fast start was never mistaken for a strong finish.',
        'Designed and built AI-assisted recurring workflows for daily performance, forward pricing, negative pickup, out-of-order rooms and competitor car counts, with freshness checks, duplicate prevention and exception thresholds.',
        "Tested a rate-shop vendor's API against our requirements, found it returned the last refresh rather than live rates, and recommended a one-property pilot before spending more."
      ],
      ja: [
        '3ホテルを対象にキャンセルの固定コホート分析を設計。予約データの作業をアナリストに指示し、セールスチームと一緒に失われた予約の理由を明らかにしました。',
        '3ホテル×4期間、計12通りの予約ペース比較を実施。序盤のペースと最終売上を切り分け、出足の良さを好結果と取り違えないようにしました。',
        '日次実績、先行価格、マイナスのピックアップ、故障客室、競合の駐車台数を追うAIワークフローを設計・構築。鮮度チェック、重複防止、例外しきい値も組み込みました。',
        'レートショップ業者のAPIを要件に照らして検証し、リアルタイムではなく前回更新分を返していることを突き止め、追加投資の前に1物件での試験導入を提案しました。'
      ],
      ko: [
        '호텔 3곳의 취소를 고정 코호트로 분석하는 방법을 설계했습니다. 예약 데이터 작업을 애널리스트에게 지시하고, 세일즈팀과 함께 놓친 예약의 원인을 밝혔습니다.',
        '호텔 3곳 × 4개 기간, 총 12가지 예약 페이스를 비교했습니다. 초반 페이스와 최종 매출을 분리해 출발이 빠르다고 결과도 좋다고 착각하지 않게 했습니다.',
        '일일 실적, 선행 가격, 마이너스 픽업, 고장 객실, 경쟁 호텔 주차 대수를 추적하는 AI 워크플로를 설계하고 만들었습니다. 데이터 신선도 확인, 중복 방지, 예외 기준도 넣었습니다.',
        '레이트 쇼핑 업체의 API를 요구사항에 맞춰 검증해, 실시간이 아니라 마지막 갱신분을 돌려준다는 걸 찾아냈습니다. 추가 지출 전에 호텔 1곳 시범 도입을 제안했습니다.'
      ]
    },
    stat: { value: '400+', label: { en: 'Hours a year recovered', ja: '年間の削減時間', ko: '연간 절감 시간' } }
  },
  {
    slug: 'hacienda-heights',
    sheet: 'A-106',
    name: { en: 'Hacienda Heights Office Renovation', ja: 'ハシエンダハイツ・オフィス改修', ko: '해시엔다 하이츠 오피스 리노베이션' },
    location: { en: 'Hacienda Heights, CA', ja: 'カリフォルニア州ハシエンダハイツ', ko: '캘리포니아주 해시엔다 하이츠' },
    size: { en: '36,045 SF', ja: '36,045平方フィート', ko: '36,045평방피트' },
    type: { en: 'Office, value-add', ja: 'オフィス・バリューアッド', ko: '오피스, 밸류애드' },
    role: { en: 'Underwriting, procurement and 3D modeling', ja: 'アンダーライティング、発注、3Dモデリング', ko: '언더라이팅, 발주, 3D 모델링' },
    summary: {
      en: 'Owner-side work on an office renovation, from helping underwrite the project to chasing every bid, working on a state-of-the-art access control system, and modeling the entire building in Blender.',
      ja: 'オフィス改修でのオーナー側の仕事。プロジェクトのアンダーライティングの補佐から、すべての見積の取りまとめ、最新の入退室管理システム、そしてBlenderでの建物全体の3Dモデル化まで。',
      ko: '오피스 리노베이션의 소유주 측 업무입니다. 프로젝트 언더라이팅 지원부터 모든 견적 확보, 최신 출입 통제 시스템 작업, 그리고 Blender로 건물 전체를 3D 모델링하는 일까지 맡았습니다.'
    },
    did: {
      en: [
        'Helped underwrite the project.',
        'Wrote the trade RFPs and chased bids until every scope was priced, including a roofing scope covering drawing references, demolition and material alternatives, HVAC pads, testing and safety.',
        'Worked on a state-of-the-art access control system for the building.',
        'Modeled the entire office building in 3D in Blender.',
        'Documented the job site in OpenSpace 360°.'
      ],
      ja: [
        'プロジェクトのアンダーライティングを補佐。',
        '工種ごとのRFPを作成し、すべての範囲に価格が入るまで見積を追いかけました。屋根工事では図面参照、解体と材料の代替案、空調機の基礎、試験、安全まで範囲に含めています。',
        '建物の最新の入退室管理システムに携わりました。',
        'オフィスビル全体をBlenderで3Dモデル化。',
        '現場をOpenSpace 360°で記録。'
      ],
      ko: [
        '프로젝트 언더라이팅을 지원했습니다.',
        '공종별 RFP를 작성하고 모든 범위에 가격이 나올 때까지 견적을 챙겼습니다. 지붕 공사는 도면 참조, 철거와 자재 대안, 공조 설비 기초, 시험, 안전까지 범위에 넣었습니다.',
        '건물의 최신 출입 통제 시스템 작업에 참여했습니다.',
        '오피스 건물 전체를 Blender로 3D 모델링했습니다.',
        '현장을 OpenSpace 360°로 기록했습니다.'
      ]
    },
    stat: { value: '36,045', label: { en: 'Square feet modeled in 3D, in Blender', ja: 'Blenderで3Dモデル化した面積(平方フィート)', ko: 'Blender로 3D 모델링한 면적(평방피트)' } }
  },
  {
    slug: 'ev-charging',
    sheet: 'A-107',
    name: { en: 'EV Charging Program', ja: 'EV充電設備プログラム', ko: 'EV 충전 설비 프로그램' },
    location: { en: 'Brea and Chino Hills, CA', ja: 'カリフォルニア州ブレア、チノヒルズ', ko: '캘리포니아주 브레아, 치노힐스' },
    size: { en: '3 sites', ja: '3拠点', ko: '3개 현장' },
    type: { en: 'Capital project', ja: '設備投資プロジェクト', ko: '설비 투자 프로젝트' },
    role: { en: 'Program coordination, application to rebate', ja: '申請からリベート受領までの統括', ko: '신청부터 리베이트 수령까지 총괄' },
    summary: {
      en: 'EV chargers at a medical office building and two hotels, carried from the utility incentive application through equipment, permits, inspections and activation to the last rebate check.',
      ja: '医療オフィスビル1棟とホテル2軒へのEV充電器導入。電力会社の補助金申請から機器、許可、検査、稼働、最後のリベート受領まで担当しました。',
      ko: '의료 오피스 빌딩 1곳과 호텔 2곳에 EV 충전기를 설치했습니다. 전력회사 보조금 신청부터 장비, 허가, 검사, 가동, 마지막 리베이트 수령까지 맡았습니다.'
    },
    did: {
      en: [
        'Coordinated Southern California Edison Charge Ready applications, with $40,000 reserved per site.',
        'Handled quotes, purchasing, deliveries, electrician estimates, permits, inspections, activation and rebate paperwork.',
        "Pushed back on an installation quote that broke a site's $40,000 budget, and approved a revised one.",
        'Later traced missing charger payouts to revenue being held back for cloud-plan renewals, and changed the setting meant to release it.'
      ],
      ja: [
        '南カリフォルニア・エジソンのCharge Ready申請を調整。1拠点あたり4万ドルの補助枠を確保しました。',
        '見積、購買、納品、電気業者の見積、許可、検査、稼働、リベート書類まで対応。',
        '1拠点の予算4万ドルを超える工事見積に異議を唱え、修正版を承認しました。',
        'その後、充電収益の送金漏れを調べ、クラウドプランの更新費に充当されていたことを突き止めて設定を変更しました。'
      ],
      ko: [
        '서던캘리포니아 에디슨의 Charge Ready 신청을 조율하고, 현장당 4만 달러의 보조금을 확보했습니다.',
        '견적, 구매, 납품, 전기업체 견적, 허가, 검사, 가동, 리베이트 서류까지 처리했습니다.',
        '현장 예산 4만 달러를 넘는 설치 견적에 이의를 제기하고, 수정 견적을 승인했습니다.',
        '이후 충전 수익 정산 누락을 추적해 클라우드 요금제 갱신비로 묶여 있던 것을 찾아내고 설정을 바꿨습니다.'
      ]
    },
    stat: { value: '$120K', label: { en: 'SCE incentives, every rebate check received', ja: 'SCEの補助金、全リベートを受領', ko: 'SCE 보조금, 리베이트 전액 수령' } }
  },
  {
    slug: 'haven-gateway',
    sheet: 'A-108',
    name: { en: 'Haven Gateway', ja: 'ヘイヴン・ゲートウェイ', ko: '헤이븐 게이트웨이' },
    location: { en: 'Ontario, CA', ja: 'カリフォルニア州オンタリオ', ko: '캘리포니아주 온타리오' },
    size: { en: '281,000 SF on 14 acres', ja: '敷地14エーカー・281,000平方フィート', ko: '14에이커 부지, 281,000평방피트' },
    type: { en: 'Class A industrial', ja: 'クラスA物流施設', ko: '클래스 A 물류센터' },
    role: { en: 'Ownership-side site coordination', ja: 'オーナー側の現場調整', ko: '소유주 측 현장 조율' },
    summary: {
      en: 'Ownership-side site coordination on a Class A distribution building through construction and handover. It now brings in $300K+ a month in lease revenue.',
      ja: 'クラスAの物流施設で、工事から引き渡しまでオーナー側の現場調整を担当。現在、月30万ドル超の賃料収入を生んでいます。',
      ko: '클래스 A 물류센터에서 공사부터 인도까지 소유주 측 현장 조율을 맡았습니다. 지금은 매달 30만 달러 이상의 임대 수익을 내고 있습니다.'
    },
    did: {
      en: [
        'Walked the site twice a week during construction and reported back to ownership.',
        'Chased fiber service after an early coverage problem until a dedicated-fiber option was confirmed.',
        "Joined the insurance walkthrough and tracked certificate-of-occupancy status with the City of Ontario alongside the tenant's representatives."
      ],
      ja: [
        '工事期間中、週2回現場を歩き、オーナーに報告。',
        '当初の回線エリアの問題のあと、専用光回線の選択肢が確定するまで追いかけました。',
        '保険会社の現地確認に同行し、テナント側の担当者とともにオンタリオ市での使用許可(CO)の状況を追跡。'
      ],
      ko: [
        '공사 기간 동안 주 2회 현장을 돌고 소유주에게 보고했습니다.',
        '초기 회선 커버리지 문제 이후, 전용 광회선 옵션이 확정될 때까지 챙겼습니다.',
        '보험사 현장 점검에 참여하고, 임차인 측 담당자와 함께 온타리오시의 사용승인(CO) 진행 상황을 추적했습니다.'
      ]
    },
    stat: { value: '$300K+', label: { en: 'Monthly lease revenue', ja: '月間賃料収入', ko: '월 임대 수익' } }
  },
  {
    slug: 'rincon',
    sheet: 'A-109',
    name: { en: 'The Rincon Mixed-Use Campus', ja: 'リンコン複合用途キャンパス', ko: '린콘 복합용도 캠퍼스' },
    location: { en: 'Chino Hills, CA', ja: 'カリフォルニア州チノヒルズ', ko: '캘리포니아주 치노힐스' },
    size: { en: '2 hotels, 235 rooms', ja: 'ホテル2軒・235室', ko: '호텔 2곳, 235실' },
    type: { en: 'Hotel, medical, retail', ja: 'ホテル・医療・商業', ko: '호텔, 의료, 상업' },
    role: { en: 'Ownership-side operations', ja: 'オーナー側の運営管理', ko: '소유주 측 운영 관리' },
    summary: {
      en: 'Ownership-side operations on a mixed-use campus with two hotels, medical office and retail: tenant power, utilities, telecom, and the paperwork that keeps an asset running.',
      ja: 'ホテル2軒、医療オフィス、商業施設からなる複合用途キャンパスで、オーナー側の運営管理を担当。テナントの電力、公共料金、通信、そして資産を回し続けるための事務手続きまで。',
      ko: '호텔 2곳, 의료 오피스, 상가로 이뤄진 복합용도 캠퍼스에서 소유주 측 운영 관리를 맡았습니다. 임차인 전력, 공과금, 통신, 그리고 자산을 계속 돌아가게 하는 행정 업무까지요.'
    },
    did: {
      en: [
        "Coordinated the engineer, electrician, city and SCE through a tenant's electrical-service change, from single-line drawings and load questions to permit approval.",
        'Moved utility and vendor accounts for the hotels, including power, water, waste, elevator phones and internet.',
        'Scoped a ten-year monthly rent-roll and cash-flow model with escalations and proration.'
      ],
      ja: [
        'テナントの電気容量変更で、設計者、電気業者、市、SCEを調整。単線結線図と負荷の確認から許可取得まで。',
        'ホテルの電力、水道、廃棄物、エレベーター電話、インターネットなどの契約を切り替え。',
        '賃料改定と日割りを含む、10年分の月次レントロールとキャッシュフローモデルの範囲を設計しました。'
      ],
      ko: [
        '임차인의 전기 용량 변경에서 설계자, 전기업체, 시, SCE를 조율했습니다. 단선 결선도와 부하 검토부터 허가 승인까지요.',
        '호텔의 전력, 수도, 폐기물, 엘리베이터 전화, 인터넷 등 계약을 이전했습니다.',
        '임대료 인상과 일할 계산을 반영한 10년 월별 렌트롤과 현금흐름 모델의 범위를 설계했습니다.'
      ]
    },
    stat: { value: '235', label: { en: 'Hotel rooms', ja: '客室数', ko: '호텔 객실 수' } }
  },
  {
    slug: 'lic-venue',
    sheet: 'A-110',
    name: { en: 'Long Island City Venue', ja: 'ロングアイランドシティの施設', ko: '롱아일랜드시티 공간' },
    location: { en: 'Long Island City, NY', ja: 'ニューヨーク州ロングアイランドシティ', ko: '뉴욕주 롱아일랜드시티' },
    size: { en: 'Large-format venue', ja: '大型エンターテインメント施設', ko: '대형 엔터테인먼트 공간' },
    type: { en: 'Entertainment, food and beverage', ja: 'エンターテインメント・飲食', ko: '엔터테인먼트, F&B' },
    role: { en: 'Market research, investor materials, field support', ja: '市場調査、投資家向け資料、現場サポート', ko: '시장 조사, 투자자 자료, 현장 지원' },
    summary: {
      en: 'Market research and investor materials for a large-format KTV and food-and-beverage venue in Long Island City, plus field notes when the building needed troubleshooting.',
      ja: 'ロングアイランドシティの大型KTV・飲食施設で、市場調査と投資家向け資料を担当。建物の不具合時には現場で記録も取りました。',
      ko: '롱아일랜드시티의 대형 KTV·F&B 공간에서 시장 조사와 투자자 자료를 맡았습니다. 건물에 문제가 생겼을 때는 현장 기록도 했습니다.'
    },
    did: {
      en: [
        'Prepared and revised investor materials, and explained why Court Square comparables differed from the rest of the Long Island City comp set.',
        'Directed collection of better offering memorandums and rent rolls when the comparables were thin.',
        'Expanded an internal project report from 11 to 34 pages with budgets, demand research and neighborhood demographics, and saw the approved version through to counsel.',
        'Logged HVAC behavior and drawing-versus-field discrepancies on site for the contractors and project managers.'
      ],
      ja: [
        '投資家向け資料を作成・改訂し、コートスクエアの比較事例がLIC全体の比較群と異なる理由を説明。',
        '比較事例が不十分なときは、より良いOMとレントロールの収集を指示しました。',
        '社内のプロジェクト報告書を予算、需要調査、地域の人口統計を加えて11ページから34ページに拡充し、承認版を弁護士に届けるまで対応。',
        '現場で空調の挙動と図面と現況の食い違いを記録し、施工業者とPMに共有しました。'
      ],
      ko: [
        '투자자 자료를 작성하고 수정했으며, 코트 스퀘어 비교 사례가 롱아일랜드시티 전체 비교군과 다른 이유를 설명했습니다.',
        '비교 사례가 부족할 때는 더 나은 투자설명서(OM)와 렌트롤 수집을 지시했습니다.',
        '내부 프로젝트 보고서를 예산, 수요 조사, 지역 인구 통계를 더해 11쪽에서 34쪽으로 확장하고, 승인본이 변호사에게 전달될 때까지 챙겼습니다.',
        '현장에서 공조 설비의 상태와 도면과 실제의 차이를 기록해 시공사와 PM에게 공유했습니다.'
      ]
    },
    stat: { value: '34', label: { en: 'Report pages, expanded from 11', ja: '報告書のページ数(11ページから拡充)', ko: '보고서 쪽수(11쪽에서 확장)' } }
  }
];

/* "Now" panel: what you're focused on right now. Keep it short and current. */
SK.now = [
  {
    en: 'Preparing underwriting and investment materials for a seven-building office campus.',
    ja: '7棟のオフィスキャンパスのアンダーライティングと投資資料を作成中。',
    ko: '7개 동 오피스 캠퍼스의 언더라이팅과 투자 자료를 준비하고 있습니다.'
  },
  {
    en: 'Scoping a one-property AI pilot for live hotel rate data.',
    ja: 'ホテルのリアルタイム料金データに向けて、1物件でのAI試験導入を設計中。',
    ko: '실시간 호텔 요금 데이터를 위해 호텔 1곳 AI 시범 도입을 설계하고 있습니다.'
  },
  {
    en: 'Pulling city building records for the next round of diligence.',
    ja: '次のデューデリジェンスに向けて、市の建築記録を収集中。',
    ko: '다음 실사를 위해 시의 건축 기록을 모으고 있습니다.'
  },
  {
    en: 'Keeping the handicap under 10.',
    ja: 'ハンディキャップを10未満にキープ。',
    ko: '핸디캡 10 미만 유지 중.'
  }
];

/* About > Route: where I've lived, oldest first. `now: true` marks today.
   `schools` are listed in order; a plain string reads the same in every language. */
SK.route = [
  {
    years: '2000–2008',
    place: { en: 'Singapore', ja: 'シンガポール', ko: '싱가포르' },
    note: { en: 'Born here', ja: '誕生', ko: '출생' },
    schools: ['EIS International Pre-School', 'EtonHouse', 'Singapore American School']
  },
  {
    years: '2008–2015',
    place: { en: 'Seoul, Korea', ja: '韓国・ソウル', ko: '서울' },
    note: { en: 'Grew up', ja: '少年時代', ko: '성장기' },
    schools: [{ en: 'Seoul Foreign School', ja: 'ソウル外国人学校', ko: '서울외국인학교' }]
  },
  {
    years: '2015–2019',
    place: { en: 'Irvine, CA', ja: 'アーバイン', ko: '어바인' },
    note: { en: 'High school', ja: '高校', ko: '고등학교' },
    schools: ['University High School']
  },
  {
    years: '2019–2024',
    place: { en: 'Riverside, CA', ja: 'リバーサイド', ko: '리버사이드' },
    note: { en: 'College', ja: '大学', ko: '대학교' },
    schools: [{ en: 'UC Riverside, B.S. Business Administration', ja: 'カリフォルニア大学リバーサイド校 経営学士', ko: 'UC 리버사이드 경영학 학사' }]
  },
  {
    years: { en: 'Today', ja: '現在', ko: '현재' },
    place: { en: 'Irvine,\u00a0CA + New\u00a0York,\u00a0New\u00a0York', ja: 'アーバイン + ニューヨーク', ko: '어바인 + 뉴욕' },
    note: { en: 'Real estate investment and development', ja: '不動産の投資と開発', ko: '부동산 투자 및 개발' },
    now: true
  }
];

/* About > Route: family, shown under the route. */
SK.roots = [
  {
    who: { en: 'Dad', ja: '父', ko: '아버지' },
    place: { en: 'Baltimore, Maryland', ja: 'メリーランド州ボルチモア', ko: '메릴랜드주 볼티모어' },
    note: { en: 'Austrian and Czechoslovak roots', ja: 'オーストリア・チェコスロバキア系', ko: '오스트리아·체코슬로바키아계' }
  },
  {
    who: { en: 'Mom', ja: '母', ko: '어머니' },
    place: { en: 'Tokyo, Japan', ja: '東京', ko: '도쿄' },
    note: { en: 'Korean, with roots in Jeju', ja: '済州島にルーツを持つ韓国人', ko: '제주에 뿌리를 둔 한국인' }
  },
  {
    who: { en: 'Brother', ja: '弟', ko: '남동생' },
    place: { en: 'Columbia University', ja: 'コロンビア大学', ko: '컬럼비아 대학교' },
    note: { en: 'Software engineer, three years younger', ja: 'ソフトウェアエンジニア、3歳下', ko: '소프트웨어 엔지니어, 세 살 아래' }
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
