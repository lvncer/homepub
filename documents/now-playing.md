# macOS: OS Now Playing（いま聴いてる曲）を出す

## 何を使ってる？

macOS 15.4+ の制約を避けるため、`/usr/bin/perl`（`com.apple.perl`）の entitlement を利用して MediaRemote(private framework)を叩く **mediaremote-adapter** 方式です。
UI側は Electron のとき `window.nowPlaying`（preload経由）を見て表示します。

## 置く場所（重要）

以下が存在する必要があります：

- `electron/now-playing/mediaremote-adapter/MediaRemoteAdapter.framework/`（フォルダ丸ごと）
- `electron/now-playing/mediaremote-adapter/MediaRemoteAdapterTestClient`（任意だけどおすすめ）
- `electron/now-playing/mediaremote-adapter/mediaremote-adapter.pl`（同梱済み）

## 配布ビルドが落ちるとき（macOS）

`MediaRemoteAdapter.framework` はシンボリックリンクを含むので、electron-builder のパッケージングで壊れてコケることがあります。
まずこれを一度実行してから、`build:electron` を再実行してください。

```bash
./electron/now-playing/mediaremote-adapter/normalize-framework.sh
```

## 動作確認（最短）

```bash
/usr/bin/perl "./electron/now-playing/mediaremote-adapter/mediaremote-adapter.pl" \
  "$(pwd)/electron/now-playing/mediaremote-adapter/MediaRemoteAdapter.framework" \
  get
```

何か再生中なら JSON、なければ `null` が返ります。
