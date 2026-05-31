# Desktop App (Electron) の使い方

このプロジェクトは **Next.js のUIをElectronで包んだデスクトップアプリ**です。

## まず結論：サーバー起動は必要？

### 配布物（dmg/zip）を使う人

サーバーを別で起動する必要はありません。
アプリ自身が内部でNextサーバを立てて、`127.0.0.1` のローカルURLを開きます。

### 開発中（dev）

Next devサーバを起動します（自動）。
`npm run dev:electron` が `next dev` を起動してからElectronを立ち上げます。
この挙動は `electron/main.ts` に実装されています。

## 開発（Electronで起動）

依存を入れてから起動します。

```bash
bun install
bun run dev:electron
```

- `dev:electron` は内部で `next dev` を起動して、`http://localhost:3000` をElectronで表示します。
- URLを変えたい場合は `NEXT_DEV_URL` を使います。

```bash
NEXT_DEV_URL="http://localhost:3001" bun run dev:electron
```

## ビルド（配布物を作る）

```bash
bun run build:electron
```

生成物は `dist/` に出ます（dmg / zip）。

> 注意: `package.json` の `build:electron` は現在 `bun run` を使っています。
> bunを入れてないなら、`npm run build:web && npm run electron:build && npx electron-builder --publish=never` でもOKです。
