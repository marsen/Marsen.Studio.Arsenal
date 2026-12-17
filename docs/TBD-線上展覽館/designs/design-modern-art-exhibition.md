# Design: 現代藝術百年 線上展覽館

**來源**：[story-20261217-01](../stories/story-20261217-01.md)

## 既有成果（原型）

已有一份可運作的單檔 HTML 原型（Claude artifact，私人連結），內容、版面、互動都已確認過：

- 56 件作品資料（中文標題、英文標題、藝術家、年代、托雷多 object id、自撰介紹）
- 5 個策展主題、17 個藝術運動，各附自撰說明
- 56 位藝術家卒年已逐一查證（Wikipedia／各館藝術家頁交叉核對）
- 35 張公有領域圖片（已縮到長邊 820px 的 JPEG，共約 2.3 MB）

這次的工作是把原型**移植**成站內頁面，不是重新設計內容。

## 架構分層

展示頁，走精簡分層（`app → presentation → lib`），純前端、不碰 DB：

```
app/[locale]/demos/modern-art/page.tsx          — 頁面殼：metadata、非官方聲明、頁尾來源（Server Component）
presentation/components/demos/modern-art/
  ├─ data.ts              — ARTWORKS、THEMES、MOVEMENTS 常數（純資料，型別見下）
  ├─ timeline.ts          — 純函式：依年代排序、分年代、公有領域判斷、分類查找
  ├─ timeline.test.ts     — 上述純函式的單元測試
  ├─ ExhibitionTimeline.tsx — 'use client'：時間軸、捲動追蹤、分類切換、放大檢視
  ├─ CategoryRail.tsx     — 側邊欄／手機頂部標籤列
  └─ ArtworkCard.tsx      — 單件作品（圖片或連結卡片＋說明＋出處）
public/images/exhibitions/modern-art/{id}.jpg   — 35 張公有領域圖片
```

資料夾用 kebab-case、元件 PascalCase、非元件 camelCase，照 CLAUDE.md 命名慣例。

## 資料型別（`data.ts`）

```ts
export type ThemeId = 'modern-life' | 'new-vision' | 'human-figure' | 'familiar' | 'abstraction';

export type Artwork = {
  id: number;             // 原型沿用的內部編號，只當 key，不對外顯示
  titleZh: string;
  titleEn: string;
  artistZh: string;
  artistEn: string;
  dateLabel: string;      // 顯示用，例如「約 1888」「1846–1847」
  sortYear: number;       // 排序用
  approximate: boolean;
  artistDied: number;     // 卒年，公有領域判斷用
  toledoObjectId: number | null;
  theme: ThemeId;
  movement: MovementId;
  description: string;    // 自撰中文介紹
  image: { width: number; height: number } | null; // 圖檔尺寸；沒有圖檔為 null（受保護作品一律 null）
};
```

`THEMES`、`MOVEMENTS` 各為 `{ id, nameZh, nameEn, color, description }[]`。

## 純函式（`timeline.ts`，寫單元測試）

```ts
export function sortByYear(items: Artwork[]): Artwork[];
export function groupByDecade(items: Artwork[]): { decade: number; items: Artwork[] }[];
export function isPublicDomain(artistDied: number, today: Date): boolean; // 逝世後滿 70 年，算到當年年底
export function shouldShowImage(a: Artwork, today: Date): boolean;      // image !== null && isPublicDomain
```

`shouldShowImage` 是雙重保險：就算日後誤放了受保護作品的圖片檔，畫面也不會顯示。`isPublicDomain` 採「逝世年 + 70 < 今年」，例如 1956 年過世者自 2027 年起才算公有領域。

## 互動（`ExhibitionTimeline.tsx`）

- **捲動追蹤**：原型用 `scroll` 事件 + `requestAnimationFrame` 找視窗中線上方最後一件作品；移植時維持同樣做法（比 IntersectionObserver 在長卡片時更穩定）
- **分類切換**：`mode: 'theme' | 'movement'`，存 localStorage。依專案的 `react-hooks/set-state-in-effect` 規則，比照 pdf-signer 的 `storage.ts` 用 `useSyncExternalStore` 讀寫，不用 `useEffect + setState`
- **放大檢視**：原生 `<dialog>`，Esc 與點背景可關閉
- **圖片**：`next/image`（本地檔，`sizes` 依版面設定，`loading` 預設 lazy）

## 樣式

- 用站內既有的 Fraunces／Geist 字型與 Tailwind tokens（`foreground`、`muted`、`accent`、`border`），不沿用原型自己的 Noto 字型與色票，讓它看起來是作品集的一部分
- 分類的識別色（5＋17 色）保留在 `data.ts`，作為時間軸圓點與標籤的顏色
- 版面：桌機兩欄（時間軸＋sticky 側邊欄），900px 以下側邊欄收成頂部可橫向捲動的標籤列，切換鈕固定在最左

## i18n

- 這次只做中文。頁面框架文字（頁標題、切換鈕、出處標籤、聲明）放 `messages/zh.json` 與 `en.json` 的新 namespace `modernArt`
- 作品與分類內容是大量資料而非介面字串，放 `data.ts`，不放 messages
- `/en/demos/modern-art`：顯示中文內容，頂部加一行 `modernArt.enNotice`（例如 “This exhibition is currently available in Chinese only.”）

## 作品頁的入口（已決定：直接在 DB 加一筆）

作品頁的 projects 存在 `landing_content.data`（jsonb，一個 locale 一列）。`Project` 型別已有 `name`、`description`、`tags`、`url`、`image`、`badge`，`SaveLandingContent` 的驗證也不限制數量，所以**不需要改結構，也不需要改後台**：頁面上線後，在 Neon 直接對 zh、en 兩列各加一筆即可。後台編輯畫面用 `projects.map` 顯示，多一筆照樣能編輯、存檔會保留。

注意事項：

- **頁面上線後再加**：`url` 指向尚未部署的路由會 404；`url` 留空則會顯示「沒有公開網址——它只在 LINE 上服役」（AIris 專用文案）
- `image` 填 `/images/demos/modern-art.png`（已附一張 1200×675 預覽圖，可自行重截）
- 首頁 `LandingPageView` 也會顯示 projects，xl 寬度一排 4 張，第 5 張會單獨落到第二排（待決定是否處理）
- 作品頁「前往網站」原本一律 `target="_blank"`；已改成 `url` 以 `/` 開頭（站內頁）時在同一分頁開啟

SQL 範本（文字換成自己的文案）：

```sql
-- 先確認現有內容
SELECT locale, data->'projects' FROM landing_content;

UPDATE landing_content
SET data = jsonb_set(
      data,
      '{projects}',
      (data->'projects') || '{
        "name": "（標題）",
        "description": "（描述）",
        "tags": ["Next.js", "..."],
        "url": "/zh/demos/modern-art",
        "image": "/images/demos/modern-art.png",
        "badge": "（標示）"
      }'::jsonb
    ),
    updated_at = now()
WHERE locale = 'zh';
-- en 列：locale = 'en'，url = '/en/demos/modern-art'
```

日後若常新增作品，再另開 PBI 讓後台支援新增／刪除。

## 其他改動

- `sitemap.ts` 的 `ROUTES` 加 `/demos/modern-art`
- `buildPageMetadata` 產生 metadata；OG 圖沿用站內預設
- 預覽圖：`public/images/demos/modern-art.png`（1200×675，時間軸首屏）
- 作品頁 `demos/page.tsx`：站內網址不開新分頁

## 測試策略

| 項目 | 測試方式 |
|---|---|
| `sortByYear`、`groupByDecade` | 單元測試（含同年份、約略年代、跨年代） |
| `isPublicDomain` | 單元測試：邊界值 1955／1956 過世，today 分別為 2026-12-31 與 2027-01-01 |
| `shouldShowImage` | 單元測試：受保護作品即使有圖檔也回傳 false |
| 資料完整性 | 單元測試：每件作品都有 theme 與 movement、id 不重複、有圖片者都有 toledoObjectId |
| 捲動追蹤、切換、放大 | `pnpm dev` 手動驗證桌機與 390px 手機寬度 |
| 建置 | `pnpm type-check`、`pnpm lint`、`pnpm build` |

## 分支與提交

- 分支：`feat/modern-art-exhibition`
- Commit 依 Conventional Commits 拆分：`feat: 新增線上展覽館資料與純函式`、`feat: 新增線上展覽館頁面`、`feat: 作品頁加入展覽館入口`、`chore: sitemap 加入展覽館`

## 不做的事

- 不放受著作權保護作品的圖片（包含縮圖）
- 不引用富邦美術館語音導覽原文、不顯示播放碼、不使用兩館標誌
- 不做英文版內容翻譯（另案）
- 不接任何外部 API；所有資料是靜態常數
