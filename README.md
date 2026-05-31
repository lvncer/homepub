# HomePub

作業の横に置いておける、自分だけのホーム画面アプリ。

好きな画像を背景に設定して、ポモドーロで集中時間を管理しながら、今流れている音楽も確認できる。ブラウザでも使えるし、デスクトップアプリとしてビルドすることもできる。

<img width="800" src="./public/demo-2026-05-31 15.04.21.png" >

## 機能一覧

| 機能名             | 機能                                   |
| ------------------ | -------------------------------------- |
| 背景画像           | 好きな画像をホーム画面に設定できる     |
| ポモドーロタイマー | 作業・休憩サイクルを管理               |
| Now Playing        | macOS で再生中の音楽をリアルタイム表示 |
| 時計               | 現在時刻を常時表示                     |

## 使い方

### ブラウザで使う

```bash
bun install
bun run dev
```

### デスクトップアプリとして使う（Electron）

```bash
bun install
bun run dev:electron
```

詳細は [documents/dev.md](documents/dev.md) を参照。

## 技術スタック

- Next.js + React 19
- Tailwind CSS v4
- Electron（デスクトップビルド）
- Biome（Lint / Format）
