export type Visual = 'robot' | 'navigation' | 'sensor' | 'software' | 'task'
type Story = { title: string; caption: string; label: string; visual: Visual; image?: string; video?: string; poster?: string; wide?: boolean; fit?: 'cover' | 'contain'; flipVertical?: boolean }
export type Project = { id: string; year: string; kind: 'robot' | 'software'; title: string; role: string; result: string; matchVideo?: string; visual: Visual; cover?: string; coverPortrait?: boolean; coverSquare?: boolean; tags: string[]; stories: Story[]; link?: string }
// 写真の置き場所とファイル名は public/images/README.md を参照。
export const projects: Project[] = [
  { id: 'kosen-2026', cover: '/images/kosen-2026/2026ロボット.jpg', coverPortrait: true, year: '2026', kind: 'robot', title: '高専ロボコン 2026', role: '発射機構の制御・スタートゾーンへの自動帰還', result: '全国大会優勝 🏆', matchVideo: 'https://www.youtube.com/watch?v=J0I6bx4I2IE&t=19291s', visual: 'robot', tags: ['S字速度プロファイル', 'FSM', 'LiDAR', 'RANSAC'], stories: [
    { title: 'S字速度プロファイル', image: '/images/kosen-2026/S字プロファイル.png', label: 'S字速度プロファイルを用いた制御の速度・出力グラフ', visual: 'robot', fit: 'contain', wide: true, flipVertical: true, caption: '加速中に雑巾が変形し、狙いどおりに飛ばない課題がありました。S字速度プロファイルを実装し、加速度の変化をなめらかにしました。画像は速度と出力のグラフです。' },
    { title: '雑巾発射機構', video: '/images/kosen-2026/launch-last-20s.mp4', poster: '/images/kosen-2026/launch-poster.jpg', label: '雑巾の発射動作', visual: 'robot', caption: '実機での発射動作。連続発射のための非同期制御にFSM（有限状態機械）を導入しました。状態遷移と遷移条件を明確にし、機構同士の干渉や想定外の挙動を設計段階で防ぎました。' },
    { title: 'RANSACによる自己位置推定', image: '/images/kosen-2026/自己位置推定.png', label: 'RANSACを用いた自己位置推定の可視化', visual: 'sensor', fit: 'contain', wide: true, caption: '春ロボコンでの反省を踏まえ、RANSACを用いたシンプルな推定処理を自作。精度とリアルタイム性の両立に取り組みました。画像は自己位置推定の可視化です。' },
  ] },
  { id: 'spring-2026', cover: '/images/spring-2026/ロボット.jpg', coverSquare: true, year: '2026', kind: 'robot', title: '関西春ロボコン 2026', role: '制御リーダー・自律移動・タスク分配・本番操縦', result: '完全自動での競技完遂に挑戦', visual: 'navigation', tags: ['エンコーダー', 'LiDAR', 'DWPP', 'PP'], stories: [
    { title: 'DWPPとPPによる経路追従', image: '/images/spring-2026/自律移動.png', label: '経路追従の可視化画面', visual: 'navigation', fit: 'contain', caption: 'DWPPは重み係数の調整が難しく、時間を節約するため、より単純なPPに変更しました。変更後は速度・安定性ともに向上しました。' },
  ] },
  { id: 'kosen-2025', cover: '/images/kosen-2025/ロボ.jpg', coverPortrait: true, year: '2025', kind: 'robot', title: '高専ロボコン 2025', role: 'LiDARを用いた自動位置調節機能の実装', result: '自動位置調節機能を制作', visual: 'sensor', tags: ['LiDAR'], stories: [
    { title: 'LiDARによる自動位置調節', image: '/images/kosen-2025/ブロック判定.png', label: 'LiDARを用いたブロック判定の可視化画面', visual: 'navigation', fit: 'contain', wide: true, caption: 'LiDARを用いた自動位置調節機能を制作しました。画像はブロック判定の可視化画面です。' },
  ] },
  { id: 'task-app', cover: '/images/task-app/カレンダー.jpg', coverPortrait: true, year: '制作中', kind: 'software', title: 'タスク管理アプリ', role: '要件定義・動作検証', result: '制作中 / 実装にAIを活用', visual: 'task', tags: ['要件定義', '動作検証', 'AIを活用した実装'], stories: [
    { title: 'タスクの一元管理', image: '/images/task-app/一覧表示.jpg', label: '制作中のタスク管理アプリの一覧表示画面', visual: 'task', fit: 'contain', caption: 'タスクの失念を減らし、メモ帳とGoogleカレンダーに分散していたタスクを一元管理するために制作しています。' },
    { title: '要件定義と動作検証', image: '/images/task-app/開発画面.png', label: 'タスク管理アプリの開発画面', visual: 'software', fit: 'contain', caption: '要件定義と動作検証は自分で行い、実装の大部分はAIに任せています。現在も制作途中です。' },
  ] },
]
