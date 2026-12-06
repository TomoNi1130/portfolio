export type Visual = 'robot' | 'navigation' | 'sensor' | 'software' | 'task'
type Story = { title: string; caption: string; label: string; visual: Visual; image?: string; video?: string; poster?: string; wide?: boolean; fit?: 'cover' | 'contain'; flipVertical?: boolean }
export type Project = { id: string; year: string; kind: 'robot' | 'software'; title: string; role: string; result: string; visual: Visual; cover?: string; coverPortrait?: boolean; tags: string[]; stories: Story[]; link?: string }
// 写真の置き場所とファイル名は public/images/README.md を参照。
export const projects: Project[] = [
  { id: 'kosen-2026', cover: '/images/kosen-2026/2026ロボット.jpg', coverPortrait: true, year: '2026', kind: 'robot', title: '高専ロボコン 2026', role: '発射機構の制御・スタートゾーンへの自動帰還', result: '全国大会優勝', visual: 'robot', tags: ['S字速度プロファイル', 'LiDAR', 'RANSAC'], stories: [
    { title: 'S字速度プロファイルの速度と出力。', image: '/images/kosen-2026/S字プロファイル.png', label: 'S字速度プロファイルを用いた制御の速度・出力グラフ', visual: 'robot', fit: 'contain', wide: true, flipVertical: true, caption: '加速中に雑巾が変形し、狙いどおりに飛ばない課題がありました。S字速度プロファイルを実装し、加速度の変化をなめらかにしました。画像は速度と出力のグラフです。' },
    { title: '発射の様子。', video: '/images/kosen-2026/launch-last-20s.mp4', poster: '/images/kosen-2026/launch-poster.jpg', label: '雑巾の発射動作', visual: 'robot', caption: '実機での発射動作。' },
    { title: '春の課題から、自己位置推定を見直す。', image: '/images/kosen-2026/自己位置推定.png', label: 'RANSACを用いた自己位置推定の可視化', visual: 'sensor', fit: 'contain', wide: true, caption: '春ロボコンでの反省を踏まえ、RANSACを用いたシンプルな推定処理を自作。精度とリアルタイム性の両立に取り組みました。画像は自己位置推定の可視化です。' },
  ] },
  { id: 'spring-2026', cover: '/images/spring-2026/cover.jpg', year: '2026', kind: 'robot', title: '関西春ロボコン 2026', role: '制御リーダー・自律移動・タスク分配・本番操縦', result: '完全自動での競技完遂に挑戦', visual: 'navigation', tags: ['計測輪', 'LiDAR', 'DWPP', 'PP'], stories: [
    { title: '計測輪とLiDARで、自律移動。', image: '/images/spring-2026/sensors.jpg', label: '計測輪・LiDARの取り付け部分', visual: 'sensor', caption: '人間の操縦を必要としない競技完遂を目指し、完全自律移動を実装。制御リーダーとしてタスク分配を行い、本番では操縦も担当しました。' },
    { title: '限られた時間で、手法を選び直す。', image: '/images/spring-2026/path-following.jpg', label: '経路追従の比較・走行の様子', visual: 'navigation', caption: 'DWPPは重み係数の調整が難しく、時間を節約するため、より単純なPPに変更しました。変更後は速度・安定性ともに向上しました。' },
    { title: '完遂率は約3割。次の改善へ。', image: '/images/spring-2026/competition.jpg', label: '競技中・テスト中の写真', visual: 'robot', caption: '完全自動で競技を完遂できる確率は約3割でした。安定性と自動動作の精度に課題が残り、次の高専ロボコンで自己位置推定を見直すきっかけになりました。' },
  ] },
  { id: 'kosen-2025', cover: '/images/kosen-2025/cover.jpg', year: '2025', kind: 'robot', title: '高専ロボコン 2025', role: 'LiDARを用いた自動位置調節機能の実装', result: '自動位置調節機能を制作', visual: 'sensor', tags: ['LiDAR'], stories: [
    { title: 'センサの情報を、ロボットの動作へ。', image: '/images/kosen-2025/position-control.jpg', label: '位置調節前後の写真・動作動画', visual: 'navigation', caption: 'LiDARを用いた自動位置調節機能を制作しました。' },
  ] },
  { id: 'spring-2025', cover: '/images/spring-2025/cover.jpg', year: '2025', kind: 'robot', title: '関西春ロボコン 2025', role: 'ロボット全体の制御・通信・モーター制御', result: '予選突破', visual: 'robot', tags: ['ROS2 topic', 'マイコン', 'モーター制御'], stories: [
    { title: 'ROS2 topicで、PCとコントローラをつなぐ。', image: '/images/spring-2025/communication.jpg', label: 'コントローラ・通信構成の画像', visual: 'software', caption: 'ROS2のtopicを用いたPCとコントローラ間の通信を担当しました。' },
    { title: 'マイコンで、モーターを制御する。', image: '/images/spring-2025/motor-control.jpg', label: 'マイコン・駆動部の写真', visual: 'robot', caption: 'マイコンを用いたモーター制御を担当し、ロボット全体の動作を実装。大会では予選を突破しました。' },
  ] },
  { id: 'ros2-helper', cover: '/images/ros2-helper/cover.jpg', year: '2025–2026', kind: 'software', title: 'ROS2 Helper', role: 'VS Code拡張機能の制作', result: 'GitHubで公開', visual: 'software', tags: ['TypeScript', 'Python', 'VS Code Extension API'], link: 'https://github.com/TomoNi1130/Vscode-Ros2Helper', stories: [
    { title: '繰り返すコマンド操作を、少なく。', image: '/images/ros2-helper/node-menu.jpg', label: 'VS Code上での動作画面', visual: 'software', caption: 'ROS2のワークスペースを解析し、ノードやlaunchファイルの実行を支援するVS Code拡張機能です。' },
  ] },
  { id: 'task-app', cover: '/images/task-app/cover.jpg', year: '制作中', kind: 'software', title: 'タスク管理アプリ', role: '要件定義・動作検証', result: '制作中 / 実装にAIを活用', visual: 'task', tags: ['要件定義', '動作検証', 'AIを活用した実装'], stories: [
    { title: '分かれていたタスクを、一つの場所へ。', image: '/images/task-app/tasks.jpg', label: '制作中のタスク管理画面', visual: 'task', caption: 'タスクの失念を減らし、メモ帳とGoogleカレンダーに分散していたタスクを一元管理するために制作しています。' },
    { title: '要件を決め、動作を確かめる。', image: '/images/task-app/requirements.jpg', label: '要件メモ・動作検証の記録', visual: 'software', caption: '要件定義と動作検証は自分で行い、実装の大部分はAIに任せています。現在も制作途中です。' },
  ] },
]
