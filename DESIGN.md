---
name: Soli Portfolio — Polestar Observatory
version: 1.0.0
theme: dark
mood:
  - nocturnal-precision
  - atmospheric-glass
  - editorial-telemetry
  - restrained-craft
colors:
  bg: "#06090f"
  bg_elevated: "#0b111b"
  surface_glass: "rgba(14, 21, 33, 0.68)"
  surface_card: "rgba(15, 22, 34, 0.82)"
  surface_hover: "rgba(21, 31, 48, 0.92)"
  border_subtle: "rgba(148, 179, 214, 0.14)"
  border_strong: "rgba(148, 179, 214, 0.28)"
  border_specular: "rgba(255, 255, 255, 0.10)"
  ink_primary: "#edf3fb"
  ink_secondary: "#a7b7cc"
  ink_muted: "#7c8fa8"
  accent_polar: "#69d6ff"
  accent_polar_soft: "rgba(105, 214, 255, 0.14)"
  accent_emerald: "#34d399"
  accent_emerald_soft: "rgba(52, 211, 153, 0.14)"
  accent_amber: "#f6bd60"
  accent_amber_soft: "rgba(246, 189, 96, 0.14)"
typography:
  display: '"Space Grotesk", "IBM Plex Sans JP", system-ui, sans-serif'
  sans: '"IBM Plex Sans JP", "Space Grotesk", system-ui, sans-serif'
  mono: '"IBM Plex Mono", "IBM Plex Sans JP", ui-monospace, monospace'
spacing:
  container_max: "1280px"
  gutter: "clamp(20px, 4vw, 48px)"
  section_y: "clamp(72px, 9vw, 132px)"
radii:
  sm: "8px"
  md: "14px"
  lg: "20px"
  xl: "26px"
  pill: "9999px"
motion:
  ease_out_expo: "cubic-bezier(0.22, 1, 0.36, 1)"
  ease_spring: "cubic-bezier(0.16, 1, 0.3, 1)"
  duration_fast: "180ms"
  duration_base: "320ms"
  duration_reveal: "720ms"
---

# DESIGN.md — Soli Portfolio ("Polestar Observatory")

## 1. Visual Direction & Brand Point of View

Soli のポートフォリオは、汎用的な「ダークモードのエンジニア紹介ページ」ではなく、**北極星（Polestar）の観測計器と現代の宣言的インフラ基盤が交差する、静謐で精密なプロダクト・ショーケース**として設計する。

ビジュアル DNA は Soli 自身が設計・運用している実体から直接導出する:

- **Polestar（Misskey サーバー）**: 静かな夜空、極星、天測座標、澄んだ光。
- **sui / hokan（個人向け資産・台帳アプリ）**: 深いオブシディアン・スレート（`#06090f`〜`#0d1219`）に、鋭利なポーラー・シアン（`#69d6ff`）と状態を示すエメラルド（`#34d399`）を組み合わせた、過剰な装飾のない機能美。
- **PKE / shared-workflows（K3s・Flux CD・OCI 配布基盤）**: ノード間トポロジー、宣言的同期、再現可能性、透明な状態遷移。

## 2. Color System & Atmospheric Depth

- **Canvas**: 単調な `#000000` は避け、深みのある夜空色 `#06090f` をベースにする。
- **Atmospheric Light**: ヒーロー上部および主要セクション背面に、ポーラー・シアン（`rgba(105, 214, 255, 0.11)`）とディープ・インディゴ（`rgba(30, 64, 118, 0.16)`）の極薄な放射光を配置し、微細な座標グリッドと粒子ノイズを重ねて奥行きを作る。
- **Atmospheric Glass**: ナビゲーションバー、テレメトリコンソール、インタラクティブ・カードには `backdrop-filter: blur(18px) saturate(140%)` と上端 `1px` の鏡面ハイライト（`inset 0 1px 0 rgba(255, 255, 255, 0.08)`）を適用する。
- **Semantic Accents**:
  - **Polar Cyan (`#69d6ff`)**: 主アクセント、アクティブ状態、データフロー、インタラクティブ要素。
  - **Signal Emerald (`#34d399`)**: 稼働状態、同期完了、安全なステータス表現。
  - **Telemetry Amber (`#f6bd60`)**: 補助的な強調・警告・監視レイヤー識別。
- **Contrast**: 本文は `#edf3fb`（コントラスト比 > 15:1）、補助文は `#a7b7cc`（> 8:1）、ラベル・メタ情報は `#7c8fa8`（> 5:1）を維持し、WCAG AA 以上を保証する。

## 3. Typography Discipline

使用するフォントファミリーを 3 種（役割は Display / Body / Mono の 2+1 系統）に厳密に制限する:

1. **Display (`Space Grotesk`)**: 大見出し、プロジェクト名、主要数値。字間を詰めた（`-0.03em`〜`-0.05em`）建築的なプロポーション。
2. **Body (`IBM Plex Sans JP`)**: 日本語リード文・説明文。`Inter` + `Noto Sans JP` の定番組み合わせを避け、端正で可読性の高い日本語技術組版を実現する。
3. **Mono (`IBM Plex Mono`)**: アイブロウ、ノード名、YAML、技術スタック、タブラー数値（`font-variant-numeric: tabular-nums`）。

## 4. Layout & Macrostructure Rhythm

量産型ポートフォリオの単調な 3 カラム連続パターンを避け、セクションごとに異なる視覚リズムを設計する:

1. **Hero**: 非対称 2 カラム（左: 強いタイポグラフィと簡潔な自己紹介 / 右: ポインター追従の Atmospheric Glass システムコンソール）＋背面の極星座標キャンバス。
2. **Flagship Infrastructure (PKE)**: インタラクティブ SVG トポロジー図 + モード切替（Topology / GitOps Flow / `hosts.yaml`）＋ノード選択インスペクター。
3. **Product Craft (`sui` & `hokan`)**: デバイスベゼルに収めた実画面ショーケース。交互の非対称配置＋クリックで拡大表示できるネイティブ `<dialog>` ライトボックス。
4. **Release Automation (`shared-workflows`)**: 9 リポジトリ向け multi-arch / OCI ビルドパイプラインの視覚化カード。
5. **Engineering Archive (Other 10 Repos)**: カテゴリフィルタ（All / Music / Fediverse / Automation & Infra）付きのインタラクティブ索引リスト。
6. **Profile & Principles**: 左に Soli の姿勢と Polestar 運用背景、右に番号付き設計原則（01〜03）＋技術スタックマトリクス。
7. **Contact Deck**: 大きなタイポグラフィ行とワンクリック・メールコピー機能を備えた終章。

## 5. Motion & Micro-interaction Craft

- **No `transition: all`**: 必ず `transform`, `opacity`, `border-color`, `background-color`, `color` 等の具体プロパティのみ指定する。
- **Easing**: `cubic-bezier(0.22, 1, 0.36, 1)` を標準とし、初速が速く着地が静かな精密機器的な減衰にする。
- **Pointer Spotlight**: カード表面および境界線にポインター追従の極薄ラジアル光（`--mx`, `--my`）を与え、ガラスの物理感を演出する。
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` ではキャンバスアニメーション、スクロール連動、トランジション、SVG パルスをすべて無効化し、即時表示を保証する。

## 6. Accessibility Floor

- 全インタラクティブ要素のタップ領域は最小 `44px〜48px` を確保する。
- `:focus-visible` に明確なポーラー・シアンのフォーカスリングを表示する。
- スキップリンク、セマンティックランドマーク、タブ・フィルタの `aria-pressed` / `aria-selected`、ライトボックスのキーボード操作（`Esc` 閉じ・フォーカス復帰）を必須とする。
- モバイル画面でナビゲーションを消さず、アクセス可能なモバイルメニューを提供する。

## 7. Anti-Slop Guardrails

- 紫〜ピンクの汎用 AI グラデーション、意味のない絵文字の羅列、架空の稼働率・架空の統計値の捏造を禁止する。
- 掲載情報はすべて Soli の実リポジトリおよび実運用構成に基づく事実のみで構成する。
