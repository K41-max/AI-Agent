# My AI Site

NVIDIA NIM（無料枠）をバックエンドにしたマルチモード AI サイト。
Fly.io をメイン、Render でも同一 Dockerfile で動作します。

## モード
- chat: 通常チャット（NVIDIA NIM ストリーミング）
- learn: 科目別の予想問題生成・採点・弱点分析（tool calling）
- security: Strix ベースの脆弱性診断（非同期ジョブ）
- research: Web 検索を伴うディープリサーチ
- image: 画像生成（プロバイダ設定時のみ）

## ローカル起動
```bash
npm install
cp .env.example .env.local   # NVIDIA_API_KEY を設定
npm run dev