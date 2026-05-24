# Bulk Renamer

Tauri + React + TypeScript + Rustで作成した、フォルダ内ファイルの一括リネームツールです。

## Features

- フォルダ選択
- ファイル一覧表示
- prefix / suffix / 開始番号 / 桁数指定
- リネーム前プレビュー
- 一時ファイル名を利用した名前衝突回避
- Rust側で実ファイル操作を実行

## Tech Stack

- Tauri v2
- React
- TypeScript
- Rust
- Vite
- Tailwind CSS

## Development

```bash
npm install
npm run tauri dev