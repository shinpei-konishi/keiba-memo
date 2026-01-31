# 競馬メモ (Keiba Memo)

競馬のレース情報を確認し、予想や結果をメモできるWebアプリケーションです。

## 機能

### ✅ レース情報表示
- 今週の土日のレース一覧
- 各レースの出走馬・枠番・オッズ・騎手
- 発走時刻・天気・馬場状態
- 重賞レースのグレード表示

### ✅ メモ機能
- レースごとにメモ作成
- 予想・結果・自由メモ
- 編集・削除
- フィルター機能（全て/結果あり/結果未入力）

### ✅ 馬の詳細情報
- 出走馬の過去レース成績
- 過去レースの全出走馬表示
- 無限に遡れる機能（モーダル表示）

## 技術スタック

### フロントエンド
- React 18
- Vite
- Axios

### バックエンド
- Node.js
- Express
- PostgreSQL
- Cheerio (netkeibaスクレイピング)

### デプロイ
- Vercel (フロント)
- Render (バックエンド)
- Supabase (データベース)

## ローカル環境でのセットアップ

### 必要なもの
- Node.js 18以上
- PostgreSQL 14以上

### 1. リポジトリをクローン

\`\`\`bash
git clone https://github.com/shinpei-konishi/keiba-memo.git
cd keiba-memo
\`\`\`

### 2. バックエンドのセットアップ

\`\`\`bash
cd backend
npm install

# 環境変数を設定
cp .env.example .env
# .envファイルを編集してDATABASE_URLを設定

# サーバー起動
npm run dev
\`\`\`

### 3. フロントエンドのセットアップ

\`\`\`bash
cd frontend
npm install

# 開発サーバー起動
npm run dev
\`\`\`

ブラウザで `http://localhost:3000` を開く

## デプロイ方法

### Supabaseでデータベース作成

1. [Supabase](https://supabase.com/)にアクセス
2. 新規プロジェクト作成
3. Database URLをコピー

### Renderにバックエンドをデプロイ

1. [Render](https://render.com/)にアクセス
2. 「New Web Service」を作成
3. GitHubリポジトリを接続
4. 設定:
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && npm start`
   - Environment Variables:
     - `DATABASE_URL`: SupabaseのDatabase URL
     - `NODE_ENV`: `production`

### Vercelにフロントエンドをデプロイ

1. [Vercel](https://vercel.com/)にアクセス
2. GitHubリポジトリをインポート
3. 設定:
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Environment Variables:
     - `VITE_API_URL`: RenderのバックエンドURL

## 使い方

1. **レース情報を取得**
   - 「更新」ボタンをクリック
   - 今週の土日のレース情報が表示される

2. **出走馬をクリック**
   - モーダルが開き、過去レース成績が表示される
   - 「詳細」ボタンでそのレースの全出走馬を確認
   - 出走馬の名前をクリックでその馬の詳細へ
   - 無限に遡れる

3. **メモを作成**
   - 「新規追加」ボタンをクリック
   - 日付・競馬場・予想などを入力
   - 「保存」ボタンで保存

4. **メモを編集/削除**
   - メモカードの編集/削除ボタンをクリック

## 注意事項

- 現在はサンプルデータを表示しています
- 実際のnetkeibaデータと連携する場合は、利用規約を確認してください
- スクレイピング頻度が高いとアクセス制限される可能性があります

## ライセンス

MIT

## 作者

shinpei-konishi
