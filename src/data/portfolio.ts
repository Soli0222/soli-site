export interface PkeNode {
  id: string;
  label: string;
  role: string;
  host: string;
  summary: string;
  components: string[];
}

export interface VisualProject {
  id: string;
  name: string;
  tagline: string;
  url: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  summary: string;
  details: string[];
  stack: string[];
}

export interface PipelineStage {
  step: string;
  title: string;
  detail: string;
}

export type ArchiveCategory = 'all' | 'music' | 'fediverse' | 'automation';

export interface ArchiveProject {
  name: string;
  summary: string;
  stack: string[];
  category: Exclude<ArchiveCategory, 'all'>;
  categoryLabel: string;
  url: string;
}

export interface PrincipleItem {
  index: string;
  title: string;
  jaSubtitle: string;
  description: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export interface ContactLink {
  name: string;
  handle: string;
  note: string;
  url: string;
  copyValue?: string;
}

export const pkeInventorySnippet = `all:
  children:
    natsume_etcd:
      hosts:
        natsume-03:
    meruto_etcd:
      hosts:
        meruto-02:
    k3s_cluster:
      children:
        k3s_server:
          hosts:
            natsume-03:
            meruto-02:`;

export const pkeNodes: PkeNode[] = [
  {
    id: 'gitops',
    label: 'Flux CD / GitOps',
    role: 'Declarative Control Plane',
    host: 'GitHub → Flux Reconciler',
    summary:
      'Ansible と Helmfile でプロビジョニングした基盤の上で、Flux CD がマニフェストと OCI Helm Chart の差分を継続的に同期します。',
    components: ['Ansible', 'Helmfile', 'Flux CD', 'OCI Helm Artifacts'],
  },
  {
    id: 'natsume',
    label: 'natsume-03',
    role: 'Public Apps & Data Cluster',
    host: 'k3s_server / natsume_etcd',
    summary:
      '外部公開アプリケーションとデータベースを集約する本番クラスタ。Polestar や各種個人アプリ、PostgreSQL 基盤を稼働させています。',
    components: ['K3s Server', 'Polestar (Misskey)', 'CloudNativePG + PGroonga', 'sui / hokan'],
  },
  {
    id: 'meruto',
    label: 'meruto-02',
    role: 'Observability, Auth & Notify',
    host: 'k3s_server / meruto_etcd',
    summary:
      '監視・通知・外部 IdP 認証などの運用基盤を分離配置。アプリ側クラスタから独立して状態を把握できる構成にしています。',
    components: ['K3s Server', 'External IdP / Auth', 'Monitoring Stack', 'Notification Hub'],
  },
  {
    id: 'workloads',
    label: 'Production Workloads',
    role: 'Services & Workers',
    host: 'Public Edge & Internal Workers',
    summary:
      'Misskey サーバー Polestar、資産・台帳アプリ、RSS・口座更新などの軽量ワーカー群を同じ宣言的パイプラインで継続デプロイします。',
    components: ['Polestar', 'sui / hokan', 'Emoji Services', 'Go Workers'],
  },
];

export const visualProjects: VisualProject[] = [
  {
    id: 'sui',
    name: 'sui',
    tagline: '将来の可処分残高を「水位」として見通す個人資産予測アプリ',
    url: 'https://github.com/Soli0222/sui',
    image: '/images/sui-dashboard.webp',
    imageWidth: 1200,
    imageHeight: 1039,
    imageAlt: 'sui のダッシュボード画面。残高推移グラフと口座別の水位バーを表示している',
    summary:
      '口座残高、固定収支、クレジットカード引き落とし、ローンから数ヶ月先の可処分残高を予測する Web アプリ。',
    details: [
      'React SPA / Hono API / PostgreSQL による軽量かつ堅牢な構成',
      'Prisma による厳格なデータモデルと MCP サーバーを併設',
      '予測イベントは自動で書き換えず、人間が確認して確定する安全設計',
    ],
    stack: ['React', 'TypeScript', 'Hono', 'Prisma', 'PostgreSQL', 'MCP'],
  },
  {
    id: 'hokan',
    name: 'hokan',
    tagline: '保有コスト・回収率・眠り資産を可視化する物品資産台帳',
    url: 'https://github.com/Soli0222/hokan',
    image: '/images/hokan-dashboard.webp',
    imageWidth: 1440,
    imageHeight: 950,
    imageAlt: 'hokan のダッシュボード画面。保有数、取得価格計、実質コスト計、眠り資産、カテゴリ別集計を表示している',
    summary:
      '物品の取得価格、見込み売却額、処分記録を一元管理し、定期的な棚卸しまで完結できる個人向け資産台帳。',
    details: [
      '保有コスト・回収率・180日超過の眠り資産を計算値としてリアルタイム算出',
      '人と AI エージェントの両方から操作できる MCP 対応 API 設計',
      '外部 IdP 認証と監査ログを最初から組み込んだ運用前提アーキテクチャ',
    ],
    stack: ['TypeScript', 'REST / MCP API', 'External IdP', 'Audit Log'],
  },
];

export const releasePipelineStages: PipelineStage[] = [
  {
    step: '01',
    title: 'Release Please',
    detail: 'Conventional Commits からバージョン・CHANGELOG・PR を自動生成',
  },
  {
    step: '02',
    title: 'Idempotency Gate',
    detail: 'semver タグと既存 revision を検査し、重複 publish を防ぐ冪等チェック',
  },
  {
    step: '03',
    title: 'Multi-Arch Build',
    detail: 'オンプレミス・外部 VPS 混在クラスタ向けにマルチアーキテクチャ image を生成',
  },
  {
    step: '04',
    title: 'OCI Publish',
    detail: 'コンテナイメージと Helm Chart を GHCR に OCI として公開し、Flux CD へ連携',
  },
];

export const archiveCategories: { id: ArchiveCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'music', label: 'Music' },
  { id: 'fediverse', label: 'Fediverse' },
  { id: 'automation', label: 'Automation & Infra' },
];

export const otherProjects: ArchiveProject[] = [
  {
    name: 'spotify-nowplaying',
    summary: 'Spotify で再生中の楽曲を Misskey / X へ素早く共有する Web アプリ。',
    stack: ['Go', 'React', 'Spotify API'],
    category: 'music',
    categoryLabel: 'Music',
    url: 'https://github.com/Soli0222/spotify-nowplaying',
  },
  {
    name: 'spotify-reblend',
    summary: '複数人のトップ曲をブレンドした共有プレイリストを生成する Web アプリ。',
    stack: ['React', 'Express', 'Spotify API'],
    category: 'music',
    categoryLabel: 'Music',
    url: 'https://github.com/Soli0222/spotify-reblend',
  },
  {
    name: 'navidrome-curator',
    summary: '音楽アーカイブから選んだアルバムだけを音楽サーバーのライブラリへコピーする管理ツール。',
    stack: ['Go', 'SQLite', 'Filesystem'],
    category: 'music',
    categoryLabel: 'Music',
    url: 'https://github.com/Soli0222/navidrome-curator',
  },
  {
    name: 'spotify-playlist-cli',
    summary: 'Spotify プレイリストへ楽曲を素早く追加するための薄いコマンドラインツール。',
    stack: ['Go', 'Spotify API', 'CLI'],
    category: 'music',
    categoryLabel: 'Music',
    url: 'https://github.com/Soli0222/spotify-playlist-cli',
  },
  {
    name: 'emoji-renderer',
    summary: 'Misskey カスタム絵文字向けに静止画 WebP とアニメーション APNG を生成するマイクロサービス。',
    stack: ['Python', 'FastAPI', 'Pillow'],
    category: 'fediverse',
    categoryLabel: 'Fediverse',
    url: 'https://github.com/Soli0222/emoji-renderer',
  },
  {
    name: 'emoji-bot-gateway',
    summary: 'カスタム絵文字関連の Bot 要求を外部サービスへ安全に仲介するゲートウェイ。',
    stack: ['TypeScript', 'Gateway'],
    category: 'fediverse',
    categoryLabel: 'Fediverse',
    url: 'https://github.com/Soli0222/emoji-bot-gateway',
  },
  {
    name: 'note-tweet-connector',
    summary: 'Misskey の投稿を X へ自動連携する軽量コネクタ。',
    stack: ['Go', 'Misskey', 'X API'],
    category: 'fediverse',
    categoryLabel: 'Fediverse',
    url: 'https://github.com/Soli0222/note-tweet-connector',
  },
  {
    name: 'pgroonga-cnpg',
    summary: 'CloudNativePG 上で高速日本語全文検索 PGroonga を使うための PostgreSQL 拡張イメージ。',
    stack: ['Python', 'Docker', 'PostgreSQL', 'CNPG'],
    category: 'automation',
    categoryLabel: 'Infra',
    url: 'https://github.com/Soli0222/pgroonga-cnpg',
  },
  {
    name: 'rss-fetcher',
    summary: 'RSS フィードを定期巡回し、meruto 上の通知基盤へ届ける小さな常駐ワーカー。',
    stack: ['Go', 'Worker'],
    category: 'automation',
    categoryLabel: 'Worker',
    url: 'https://github.com/Soli0222/rss-fetcher',
  },
  {
    name: 'mf-account-reloader',
    summary: 'MoneyForward Me の口座データ更新を自動実行する定期ワーカー。',
    stack: ['Go', 'Automation'],
    category: 'automation',
    categoryLabel: 'Worker',
    url: 'https://github.com/Soli0222/mf-account-reloader',
  },
];

export const principles: PrincipleItem[] = [
  {
    index: '01',
    title: 'Infrastructure as Code',
    jaSubtitle: '再現できる構造だけを残す',
    description:
      'ノード構成、クラスタ同期、権限管理、リリース手順をすべてコードに落とし込み、手作業に依存しない再現可能な状態を維持します。',
  },
  {
    index: '02',
    title: 'Operations First',
    jaSubtitle: '運用を後付けにしない',
    description:
      '監視、外部 IdP 認証、バックアップ、監査ログを設計初期から前提に組み込み、長く安心して動かし続けられるシステムを作ります。',
  },
  {
    index: '03',
    title: 'Machine-Readable Data',
    jaSubtitle: '人と AI の両方から扱える台帳',
    description:
      '資産予測や物品台帳は構造化された API と MCP 経路を併設し、人間の視覚的な判断と AI の自動処理が自然に協調する形を目指します。',
  },
];

export const stackGroups: StackGroup[] = [
  {
    label: 'インフラと GitOps',
    items: ['Kubernetes (K3s)', 'Ansible', 'Helmfile', 'Flux CD', 'CloudNativePG', 'Docker / OCI'],
  },
  {
    label: '言語とランタイム',
    items: ['Go', 'TypeScript', 'Python', 'React', 'Hono', 'FastAPI'],
  },
  {
    label: 'データ・認証・自動化',
    items: ['PostgreSQL / PGroonga', 'Prisma', 'MCP', 'GitHub Actions', 'External IdP', 'Misskey'],
  },
];

export const contactLinks: Record<'github' | 'misskey' | 'x' | 'email', ContactLink> = {
  github: {
    name: 'GitHub',
    handle: '@Soli0222',
    note: 'リポジトリ・Helm Chart・ワークフロー',
    url: 'https://github.com/Soli0222',
  },
  misskey: {
    name: 'Misskey',
    handle: '@Soli_0222',
    note: 'Polestar — mi.soli0222.com',
    url: 'https://mi.soli0222.com/@Soli_0222',
  },
  x: {
    name: 'X',
    handle: '@Soli_str08',
    note: '更新情報と日々の記録',
    url: 'https://x.com/Soli_str08',
  },
  email: {
    name: 'Email',
    handle: 'contact@soli0222.com',
    note: '直接のお問い合わせ',
    url: 'mailto:contact@soli0222.com',
    copyValue: 'contact@soli0222.com',
  },
};
