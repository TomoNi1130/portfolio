# Nishihori Tomoki — Portfolio demo

写真中心の制作物一覧と、プロジェクトごとの詳細ページを備えたローカルデモです。
React + TypeScript + Vite + Tailwind CSSを使用しています。

## 起動

```bash
npm install
npm run dev
```

表示されたLocal URLを開いてください。一覧の写真枠から個別ページへ移動できます。
ハッシュ形式のURLなので、静的ホスティングでも詳細ページを直接開けます。

## 写真を入れる

現在の図はすべて写真差し替え用の仮表示です。実際の機体や測定データを表す図ではありません。

1. `public/images/` の活動別フォルダを開きます。
2. 各フォルダのREADMEを参考に、指定の名前でJPG画像を置きます。
3. ブラウザを再読み込みしてください。コードの編集は不要です。

例：2026年高専ロボコンの代表写真は `public/images/kosen-2026/cover.jpg`、
発射機構は `public/images/kosen-2026/launch.jpg` です。

写真はすべて任意で、未配置の場所は仮表示のままです。
PNG・WebPなどを使う場合は `src/projects.ts` の該当する画像パスを変更してください。
詳しくは `public/images/README.md` を参照してください。

## 編集場所

- `src/projects.ts`：活動内容、写真のパス、写真に添える説明。
- `src/App.tsx`：一覧・詳細ページ・ページ移動・写真表示。
- `src/intro.tsx`：トップの短い自己紹介。
- `src/index.css`：配色、余白、写真サイズ、スマホ向けの配置。
- `index.html`：ページタイトルと検索・OGP用の説明。

## ビルド

```bash
npm run build
npm run preview
```

公開用ファイルは `dist/` に生成されます。このデモは自動では公開されません。
