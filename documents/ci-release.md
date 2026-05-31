# デスクトップアプリのリリース CI

Electron ビルドをタグプッシュで自動リリースする構成のメモ。

## 想定フロー

```txt
git tag v1.0.0
git push origin v1.0.0
  ↓
GitHub Actions が起動
  ↓
bun run build:electron（dmg / zip 生成）
  ↓
GitHub Releases に自動アップロード
```

## GitHub Actions ワークフロー（案）

`.github/workflows/release.yml` を作成する。

```yaml
name: Release

on:
  push:
    tags:
      - "v*"

jobs:
  build:
    runs-on: macos-latest

    steps:
      - uses: actions/checkout@v4

      - uses: oven-sh/setup-bun@v2
        with:
          bun-version: latest

      - name: Install dependencies
        run: bun install

      - name: Build Electron app
        run: bun run build:electron
        env:
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}

      - name: Upload artifacts to GitHub Releases
        uses: softprops/action-gh-release@v2
        with:
          files: dist/**
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

## 考慮事項

### コード署名（macOS）

署名なしでもビルドは通るが、配布すると Gatekeeper にブロックされる。
`signIgnore` で `MediaRemoteAdapter.framework` は除外済み（`package.json` 参照）。

正式配布するなら以下が必要：

- Apple Developer 証明書（`CSC_LINK` / `CSC_KEY_PASSWORD`）
- Notarization（`APPLE_ID` / `APPLE_APP_SPECIFIC_PASSWORD` / `APPLE_TEAM_ID`）

GitHub Secrets に登録して `build:electron` 実行時に渡す。

### バージョン管理

`package.json` の `version` とタグを一致させる運用を推奨。
タグ名 `v1.2.3` → `package.json` の `"version": "1.2.3"` のように合わせる。

### electron-builder の `--publish` オプション

現在 `build:electron` は `--publish=never` になっている。
CI でリリースする場合は `--publish=always` に変えるか、`softprops/action-gh-release` 側でアップロードする（上記ワークフローは後者）。

## ローカルでリリースビルドを確認する

```bash
bun run build:electron
# dist/ に dmg と zip が生成される
open dist/
```
