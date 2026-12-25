const BASE = process.env.PUBLIC_URL;

export const worksData = [
  {
    id: 1,
    title: 'DreamMayday',
    featured: true,
    achievement: 'BitSummit Gamejam 2025 総合グランプリ',
    category: '2D Co-op',
    duration: '3か月',
    technology: ['Unity', 'C#'],
    description: 'BitSummit Gamejam 2025にて総合グランプリ\n（最優秀賞）を受賞した協力コミュニケーションゲーム',
    detailedDescription: {
      overview: 'BitSummit Gamejam 2025にて初対面の10人で制作し、展示したプロジェクト',
      content: '通常のモニターと球状のモニターを用いた2画面マルチプレイのコミュニケーションゲーム。\n2人のプレイヤーは「ドリームサポーター」として、夢と現実それぞれの立場から住人（NPC）の睡眠を守ります。夢側のプレイヤーは眠る住人の夢を観察し、異変を検知してもう片方のプレイヤーに共有します。現実側のプレイヤーはその情報をもとに原因を特定し、適切に対処します。2人の連携によって、朝まで快適な眠りを維持することを目指すゲームです。',
      role: '企画立案 \n仕様書作成 \nマネジメント（タスク割り当てやスケジュール調整） \nマルチディスプレイ制御プログラムの実装\n 複数シーンのAdditive読み込みの実装 \nソース管理',
    },
    features: ['チーム開発', 'ゲームジャム', 'マルチプレイ', '2画面', '球状モニター', '総合グランプリ受賞', '多数回展示'],
    image: `${BASE}/Image/works/DreamMayday/DreamMayday.png`,
    links: {
      itch: 'https://bitsummit-gamejam.itch.io/dreammayday',
      github: 'https://github.com/BSGJ2025-w-12/DreamMayday_Scripts',
      Youtube: 'https://youtu.be/t4DQaSw2VJk?si=8auwvXWbhMSgRNEL',
      note: 'https://note.com/taka10822/n/nd1916fb6d500',
      website: 'https://gameparade.creators-guild.com/works/3186',
    },
  },
  {
    id: 2,
    title: 'CRASH REPORT',
    featured: true,
    achievement: '学生ゲーム制作団体「TOMSN」第1弾',
    category: '3D Action',
    duration: '3か月',
    technology: ['Unity', 'C#', 'Blender'],
    description: '自身で設立した学生ゲーム制作団体「TOMSN」で制作した第1弾のゲーム',
    detailedDescription: {
      overview: 'アルバイト先のメンバーを誘い、初めて共同でゲーム開発した3Dアクションゲーム',
      content: '学生5人のチーム「TOMSN」（現在は8人）を設立し、制作した3Dアクションゲーム。\nユニークな敵が多数出現するステージ内にレーザーを駆使して突き進み、すべての敵を撃破することでクリアとなる、爽快感のあるゲームです。',
      role: '企画立案 \n仕様書作成 \nマネジメント（タスク割り当てやスケジュール調整） \n敵の実装（ラビット、ラムダオクトパス） \nステージ制作 \n一部敵の攻撃で使用する3Dモデルの作成',
    },
    features: ['チーム開発', 'TOMSN第1弾', 'アジャイル開発', 'チーム設立', '初の共同ゲーム開発'],
    image: `${BASE}/Image/works/CrashReport/CRASH REPORT.png`,
    links: {
      unityroom: 'https://unityroom.com/games/crash_report',
      github: 'https://github.com/TOMSNtomsn/CRASH-REPORT',
      Youtube: 'https://youtu.be/TGv2T4rzuc0?si=Gj0YHfU6Lz7dcp_I',
      note: 'https://note.com/taka10822/n/n9265ce5cd160',
      website: 'https://gameparade.creators-guild.com/works/legacy-2291/',
    },
  },
  {
    id: 3,
    title: '研究室からの脱出',
    category: '3D Escape',
    duration: '2か月',
    technology: ['Unity', 'C#', 'Photon PUN2', 'Blender', 'Mixamo', '3Dスキャン'],
    description: '研究室のメンバーで制作した現実空間をゲーム舞台に落とし込んだマルチプレイ脱出ゲーム',
    detailedDescription: {
      overview: '研究室のメンバーで制作した研究室や教授、私が登場するマルチプレイ脱出ゲーム',
      content: '教授の定年により研究室が数年後に閉鎖されることを受け、\n研究室空間をデジタル上に残すことを目的に、5人で制作したマルチプレイ脱出ゲーム。\n私のバイクのナンバーやメンバーの執筆論文の参考文献数など、内輪ネタを活かしたギミックを多数実装しています。さらに、天気APIを用いた仕掛けやマルチプレイならではの協力要素も取り入れています。なお、個人情報保護の観点から本作品は非公開としています。',
      role: '企画立案 \n仕様書作成 \nマネジメント（タスク割り当てやスケジュール調整） \n人物のスキャンとモデリング \nマルチプレイ実装（サーバー接続や同期処理） \nソース管理 ',
    },
    features: ['チーム開発', 'マルチプレイ', '3Dスキャン', '空間保存'],
    image: `${BASE}/Image/works/MultiEscape/MultiEscape.png`,
    links: {
      github: 'https://github.com/Taka100822/LabEscapeGame',
      note: 'https://note.com/taka10822/n/n9031b5fbc073?sub_rt=share_pw',
    },
  },
  {
    id: 4,
    title: 'POGO・Stadium',
    featured: true,
    achievement: 'Steam / Nintendo Switch で発売',
    category: '3D Strategy Action',
    duration: '10か月',
    technology: ['Unity', 'C#', 'Tiled'],
    description: 'アルバイトとして参加した新感覚のホッピング陣取りバトルゲーム',
    detailedDescription: {
      overview: 'アルバイトでプランナー兼プログラマーとして開発に参加した戦略アクションゲーム',
      content: '夜のバトルスタジアムを舞台とした、アクションと戦略性を組み合わせた陣取りゲーム。\nプレイヤーはフィールドを構成するブロックの形状を読み取りながらエリアを切り取り、自身の陣地を拡大します。獲得したエネルギーを活用することで攻撃が可能となり、移動ルートの確保や陣地管理といった判断が重要です。',
      role: '演出の仕様作成 \nローカライズデータ作成 \nステージ制作 \nブロック落下演出の実装 \n背景制作補助',
    },
    features: ['中規模開発', 'アルバイト', '収益化タイトル'],
    image: `${BASE}/Image/works/PogoStadium/PogoStadium.png`,
    links: {
      steam: 'https://store.steampowered.com/app/3672410/POGO_Stadium',
      nintendo: 'https://store-jp.nintendo.com/item/software/D70010000104217',
      Youtube: 'https://youtu.be/1p6bkLrbkSs?si=lP8HiRBbq7188G88',
      website: 'https://pogostadium.com',
    },
  },
  {
    id: 5,
    title: 'ふらちな海賊団',
    category: '2D Party',
    duration: '3日間',
    technology: ['Unity', 'C#', 'Adobe After Effects'],
    description: '学生チーム対抗ゲームジャム2026に参加し、制作したパーティーゲーム',
    detailedDescription: {
      overview: 'お題の「ふらち」を「“ふ”を拉致（らち）する」というコンセプトで制作したパーティーゲーム',
      content: '武蔵野市で行われた学生チーム対抗ゲームジャム2026で制作したパーティーゲーム。\n1人のプレイヤーがターゲットとなる「ふ」を書き写し、他のプレイヤーは書き写された「ふ」をもとに、ステージ内の「ふ」の中から拉致すべき「ふ」を探し当てます。模写力と観察力が試される、みんなでワイワイ楽しめるゲームです。',
      role: '企画立案 \n仕様書作成 \nマネジメント（タスク割り当てやスケジュール調整） \n「ふ」のステージ配置',
    },
    features: ['チーム開発', 'ゲームジャム', 'マルチプレイ'],
    image: `${BASE}/Image/works/Furachi/Furachi.png`,
    links: {
      unityroom: 'https://unityroom.com/games/stgj2026_team5',
      note: 'https://note.com/taka10822/n/nec8736e17f99?sub_rt=share_pw',
      Youtube: 'https://youtu.be/N1MSZDxo5Ps',
    },
  },
  {
    id: 6,
    title: '米フレンドを残さないで！',
    category: '2D Action',
    duration: '1週間',
    technology: ['Unity', 'C#'],
    description: 'Unity1WeekGamejamで制作したお茶碗に米粒があるかどうかを高速判断する2Dアクションゲーム',
    detailedDescription: {
      overview: 'Unity1WeekGameJamの「しろ」というテーマで制作した作品',
      content: '返却される茶碗を確認し、お米が残っていないかチェックするゲーム。\n茶碗を半回転させて確認し、お米が残っていなければ「OK」、一粒でも残っていれば「返却」を素早く正確に選択します。3回までのミスが許される中で、いくつ茶碗を回収できるかといった食堂ゲームです。',
      role: '企画立案 \n仕様書作成',
    },
    features: ['チーム開発', 'ゲームジャム', 'unity1week 2回目参加', 'Xでの制作メンバー募集に応募'],
    image: `${BASE}/Image/works/MyFriend/MyFriend.png`,
    links: {
      unityroom: 'https://unityroom.com/games/ricefriend',
    },
  },
  {
    id: 7,
    title: 'わけあい',
    category: '3D Puzzle',
    duration: '1週間',
    technology: ['Unity', 'C#'],
    description: 'Unity1WeekGamejamで制作したハートを分け合い、町を明るくする3Dゲーム',
    detailedDescription: {
      overview: 'Unity1WeekGameJamの「あい」というテーマで制作した作品',
      content: 'ハートを住民に分け与えることで、暗い町を明るくしていく3Dパズルゲーム。\nプレイヤーは自身のハートを愛が不足している住民に分け与えていきますが、与えすぎてハートがなくなるとゲームオーバーとなります。\nハートをくれる住民と必要としている住民を見極めながら、町全体に愛を広げていきます。',
      role: '個人制作のためすべて',
    },
    features: ['個人開発', 'ゲームジャム', 'unity1week 初参加', 'Unity Asset使用'],
    image: `${BASE}/Image/works/Wakeai/Wakeai.png`,
    links: {
      unityroom: 'https://unityroom.com/games/wakeai',
      github: 'https://github.com/Taka100822/Unity1WeekGameJam_1st',
      note: 'https://note.com/taka10822/n/n25c7fc449fc2?sub_rt=share_pw',
    },
  },
  {
    id: 8,
    title: '学部卒業研究用ゲーム',
    category: '2D Action',
    duration: '5か月',
    technology: ['Unity', 'C#', 'Python', 'R'],
    description: 'ゲームの視覚情報に関する研究のために作成した2Dアクションゲーム',
    detailedDescription: {
      overview: 'ゲームのテキストの提示数がゲーム体験に与える影響を調査するために制作したゲーム',
      content: '学部研究「テキストによる視覚提示数がゲーム体験に及ぼす影響」の実験用に制作しました。\n実験参加者は3つのステージをそれぞれのテキスト表示数パターンでプレイし、各ステージ終了後にアンケートに回答しました。そこで得られた主観評価と、ゲームログから得られる客観的指標（リトライ回数やクリアタイム）をもとに、テキスト表示数がゲーム体験に与える影響を統計的に分析しました。\nこの研究は最終的に学会にて発表しました。',
      role: '個人制作のためすべて',
    },
    features: ['個人開発', '研究用途', 'データ収集機能', 'ゲームログ分析', 'Tilemap', 'Unity初作品'],
    image: `${BASE}/Image/works/ReserchGame/ReserchGame.png`,
    links: {
      github: 'https://github.com/Taka100822/Graduation-Study',
    },
  },
  {
    id: 9,
    title: 'Dear you, FROM FAN （ペラ1）',
    category: 'Game Proposal',
    duration: '1週間',
    technology: ['Unity', 'PowerPoint'],
    description: '株式会社バンダイナムコスタジオ様の主催の「ゲームアイディア創造コンテスト」にて入賞',
    detailedDescription: {
      overview: 'バンダイナムコスタジオ様のゲームアイディア創造コンテストにて入賞したペライチ',
      content: 'アイドルを支える裏方として、ファンレターやプレゼントを検閲し、安全を守るゲーム企画書。\nプレイヤーは日々変化する検閲ルールをもとに、郵便物を制限時間内に正確に仕分けていきます。本作の特徴は、「規則を守る責任」と「ファンの想いを届けたい感情」の間で揺れ動く心理的な葛藤にあります。誤った判断はアイドルへの被害や信頼関係の損失につながるため、正確さと判断力が求められます。\n単なる作業ゲームではなく、裏方としてアイドルを支える責任とプレッシャーを体験できるアドベンチャーゲームです。',
      role: '個人制作のためすべて',
    },
    features: ['企画書', '入賞作品'],
    image: `${BASE}/Image/works/Dear/Dear.png`,
    links: {
      pdf: `${BASE}/PDF/Dear you, FROM FAN.pdf`,
    },
  },
  {
    id: 10,
    title: '研究室在室状況可視化システム',
    category: 'IoT System',
    duration: '1か月',
    technology: ['Node.js', 'Express', 'Python', 'local-devices', 'Raspberry Pi'],
    description: 'LANスキャンとRaspberry Piを用いて研究室の在室状況を可視化し、Discordロールとも連携する在室管理システム',
    detailedDescription: {
      overview: '研究室メンバーの在室状況を、LANスキャン・物理LED・Discordロール連携によってリアルタイム可視化するシステムをチームで開発',
      content: 'Node.jsでLAN内の端末を定期スキャンし、MACアドレスと登録ユーザー情報を照合することで在室判定を行うシステム。\n'
      + '単発スキャンではなく、スライディングウィンドウによる履歴管理と閾値判定を採用することで、ネットワーク揺らぎによる誤判定を抑制しています。\n'
      + '在室状態はRaspberry Pi GPIOを利用した物理LEDに反映され、さらにDiscord Botを通じて研究室Discordサーバーのロールとも同期されます。\n'
      + 'また、Node.jsからPythonスクリプトを呼び出す構成にすることで、在室判定ロジックとGPIO制御の責務分離を行い、保守性と拡張性を高めています。',
      role: '企画立案 \nマネジメント（タスク割り当てやスケジュール調整） \nフロントエンド実装 \nDiscord Botの実装',
    },
    features: ['チーム開発', 'LANスキャンによる在室判定', 'Raspberry Pi GPIOによるLED制御', 'Discord連携'],
    image: `${BASE}/Image/works/AttendanceBoard/AttendanceBoard.jpg`,
    links: {
      github: 'https://github.com/Dev-LAB-entry-exit-system/attendance-board-raspberry-controller'
      ,note: 'https://note.com/taka10822/n/n6e216e414d70?sub_rt=share_pw',
    },
  },
  {
    id: 11,
    title: 'フリージア',
    category: 'Adventure',
    duration: '1年',
    technology: ['Unity', 'C#', 'Live2D'],
    description: '自身で設立した学生ゲーム制作団体「TOMSN」で制作した第2弾のゲーム',
    detailedDescription: {
      overview: '未知の言語が書かれたノートを解読することで、物語を進めるアドベンチャーゲーム',
      content: '読めない文字で書かれたノートを、妖精とともに読み解いていく言語解読アドベンチャー。\n記憶を失った「僕」として、ノートに隠された真実と『フリージア』というタイトルの意味に迫ります。\n'
      + 'ノートの単語を選ぶと日本語の訳の候補が表示され、絵や記号、同じ単語がほかのページのどこに出てくるかを手がかりに、ふさわしい訳を選びます。読み解いた単語を組み合わせて起こす行動によって、結末が変わります。\n'
      + 'どの単語から読み解くかはプレイヤーの自由で、読めた単語が次の手がかりとなり、解読が連鎖的に広がっていきます。どこから手をつけても連鎖が途切れないよう、80語を超える単語のつながりと配置を綿密に設計しました。\n'
      + '0からデザインした未知の文字、霧と光の粒が漂う3Dの森、しなりながら1枚ずつめくれるノート、Live2Dで表情豊かに寄り添う妖精によって、物語の世界に入り込むような没入感を生み出しています。',
      role: '企画立案 \n仕様書作成 \nマネジメント（タスク割り当てやスケジュール調整）\nシナリオ',
    },
    features: ['チーム開発', 'TOMSN第2弾', 'アジャイル開発'],
    image: `${BASE}/Image/works/p-victory/p-victory.gif`,
    thumbnail: `${BASE}/Image/works/p-victory/p-victory2.png`, // 一覧のカードだけ GIF ではなくタイトル画面にする
    links: {
      Youtube: 'https://youtu.be/fiTdaxOIgJE',
      website: 'https://gameparade.creators-guild.com/works/work-20261104-019/',
      article: 'https://cmex.kyoto/2026/12/20/62296/#toc7',
    },
  },
  {
    id: 12,
    title: '研究用ゲーム',
    category: '3D RPG',
    duration: '2か月',
    technology: ['Unity', 'C#'],
    description: 'AIとゲームに関する研究のために作成した3Dアクションゲーム',
    detailedDescription: {
      overview: '修士研究用に制作中のゲーム、実験のため、詳細は伏せます',
      content: '研究の実験に使用中の3DRPGゲーム（2026年11月現在）',
      role: '個人制作のためすべて',
    },
    features: ['研究用途', 'データ収集機能', 'ゲームログ分析'],
    image: `${BASE}/Image/works/MasterResearch/MasterResearch.png`,
    links: {
    },
  },
  {
    id: 13,
    title: '冷蔵庫管理アプリ',
    category: 'Web App',
    duration: '3か月',
    technology: ['Nuxt3', 'Vue.js'],
    description: '研究室の冷蔵庫内食品・飲料品管理のためのWebアプリ',
    detailedDescription: {
      overview: 'フロントエンドの一部分を担当した冷蔵庫内食品・飲料品管理Webアプリケーション',
      content: '初めてチーム開発で制作した冷蔵庫内の食品・飲料品管理Webアプリケーション。\n商品のバーコードをリーダーで読み込ませることで自動で登録が行われます。主な機能は登録、削除、更新およびリストの表示です。',
      role: '登録モーダルの設計と実装',
    },
    features: ['チーム開発', 'フロントエンド担当', 'UI/UX設計', '初の共同開発'],
    image: `${BASE}/Image/works/fridge-manager/fridge-manager.png`,
    links: {
      github: 'https://github.com/KIT-HI-ProgrammingContestGroupC/fridge-manager',
    },
  },
];

// 一覧の並び順（作品 id）。ここにない作品は末尾に並ぶ
export const workOrder = [1, 11, 4, 2, 3, 5, 6, 7, 12, 8, 9, 10, 13];

