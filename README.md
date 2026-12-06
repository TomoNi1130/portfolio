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

1. `public/images/` に写真を置きます。
2. `src/projects.ts` の対象プロジェクトに `cover: '/images/写真名.jpg'` を追加します。
3. 個別の説明写真は `stories` 内の項目に `image: '/images/写真名.jpg'` を追加します。

未指定の写真は仮表示のまま残ります。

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
