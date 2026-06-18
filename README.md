# ORDN LP

個人事業（屋号 **ORDN / オルダン**）のコーポレートLP。中小企業向けNotion導入・情報整理支援。

- 制作元: `~/Downloads/ordino-lp_3.html`（旧屋号 Ordino 表記）からProjectsへ移管
- ブランド: **ORDN（オルダン）** / ドメイン想定 `ordn.jp` / 連絡先 `info@ordn.jp`
- 由来: ラテン語 ordo（秩序・配列）に着想を得た屋号。ordo は ordinare（整える）や英語 order の語源でもあり、情報や業務を秩序立てて整理する想いを込めている

## 構成（顧客起点の王道LP）
課題提起 → ベネフィット(Solution) → 特長(Features) → 4週間フロー → プラン3つ → デモ → 事例 → 代表メッセージ → Company(MVV/由来) → FAQ → フォーム

プラン3つ: ①Notionテンプレート（フロント）/ ②導入支援フル（推奨）/ ③柔軟サポート（研修・運用伴走のみ）

## ファイル
- `index.html` — LP本体（単一HTML / インラインCSS・JS）
- `assets/*.png` — 生成済みのLP画像。現状の `index.html` はPNGを参照
- `assets/*.svg` — 旧プレースホルダー。差し戻しや比較用に残置

| パス | 用途 |
|---|---|
| assets/hero-ui.png | ヒーロー: Notionワークスペース |
| assets/hero.png | 旧ヒーロー候補 |
| assets/dashboard.png | 整理されたダッシュボード |
| assets/feature-onboarding.png | 業務整理・伴走サポート |
| assets/feature-integration.png | ツール連携 |
| assets/feature-5s.png | 情報整理・デジタル5S概念図 |

GitHub公開対象外:

- `assets/profile-photo*.png` — プロフィール写真の検討素材
- `assets/portrait.*` — 旧プロフィール素材
- `assets/notion-consulting-partner.png` — Notionコンサルティングパートナー正式化後に公開対象へ戻す

## 残タスク
- [x] 画像6枚をGPT生成 → assets/ へ差し替え（`index.html` はPNG参照に変更済み）
- [ ] デモ動画スロット（`#demo`）にYouTube/Loom埋め込み
- [ ] フォーム本番接続（`api/contact.js` からWeb3Formsへ送信。Vercel環境変数 `WEB3FORMS_ACCESS_KEY` の設定が必要）
- [ ] 屋号 ORDN 最終確定の確認 / `ordn.jp` ドメイン・メール開設
- [ ] サーバーへアップ

## プレビュー
ブラウザで `index.html` を直接開く（ビルド不要）。

## 公開（Vercel）
静的HTMLサイトなので、Vercelではビルド不要で公開できます。

推奨手順:

1. GitHubにこのプロジェクトをpush
2. Vercelで「Add New Project」からGitHubリポジトリを選択
3. Framework Presetは「Other」のまま
4. Build Commandは空、Output Directoryも空のままDeploy
5. VercelのProject Settings → Domainsから取得済みドメインを追加
6. ドメイン取得元のDNSに、Vercelから表示されたAレコードまたはCNAMEを設定

`vercel.json` では、画像アセットの長期キャッシュと基本的なセキュリティヘッダーのみ設定しています。

Notionパートナー枠は `index.html` 内の `showNotionPartner` を `true` にすると表示できます。正式化までは `false` のまま運用します。

## 問い合わせフォーム
フォームはVercelのServerless Function `api/contact.js` を経由してWeb3Formsへ送信します。

本番化に必要な設定:

1. Web3Formsで受信先メールアドレス用のAccess Keyを取得
2. Vercel Project Settings → Environment Variables に以下を追加
   - Name: `WEB3FORMS_ACCESS_KEY`
   - Value: Web3Formsで発行されたAccess Key
   - Environment: Production
3. Vercelで再デプロイ
4. `ordn.jp` のフォームからテスト送信

環境変数が未設定の場合、フォームは「送信設定が未完了」と表示して送信を止めます。
