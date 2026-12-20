# Text Compare 关键词机会分析

- 数据区间：2026-11-20 ~ 2026-12-20（近 30 天，Worldwide）
- 数据源：`searched_with_rising-searches_queries_*.csv` + `searched_with_top-searches_queries_*.csv`
- 合并去重：**58 个唯一查询**
- 说明：`search interest` 是相对热度（0–100，非绝对搜索量）；`increase percent` 为环比变化，`Breakout` = 从近乎零爆发式增长

---

## 一、数据体检：58 个词里只有 21 个和你有关

| 分类 | 数量 | 占比 | 判断 |
|---|---:|---:|---|
| 工具相关（compare/diff） | 21 | 36% | ✅ 唯一可用池，但头部是红海 |
| 教育测验题（question 1answer…） | 12 | 21% | ❌ 教育平台流量，与工具无关 |
| 竞品/品牌词（diffchecker、beyond compare…） | 9 | 16% | ⚠️ 导航意图，转化差 |
| 无关词（prevention、caution、text structure…） | 9 | 16% | ❌ 彻底无关 |
| 泛 AI 赛道（ai humanizer、text to video ai…） | 6 | 10% | ⚠️ 热门但要另起炉灶 |
| json formatter | 1 | 2% | ✅ 单独列出，见下 |

**结论：64% 的"上升词"是噪声。** 如果按这些词去建站，等于把内容权重喂给教育测验题和竞品品牌。

---

## 二、老站为什么一年零流量

头部 6 个词的热度和趋势：

| 查询 | 热度 | 趋势 |
|---|---:|---:|
| compare online text | 100 | -1% |
| compare text online | 100 | -2% |
| online compare text | 100 | -2% |
| text compare online | 99 | -2% |
| online text compare | 99 | -2% |
| compare two text | 99 | +10% |

**根因判断：**
1. **主词全是存量红海。** 热度 99–100 但趋势 -1%~-2%——这是典型的成熟停滞词，流量被 Diffchecker、Beyond Compare、Google 自带工具等老牌瓜分完毕。新域名正面硬刚 = 送死。
2. **词序变体不产生增量。** `compare text online` / `online compare text` / `text compare online` 本质是同一个词的排列组合，全部指向同一批 SERP，做 6 个页面只会自己打自己。
3. **流量 ≠ 排名。** 这些 CSV 是 Google Trends 的趋势查询，不是你站点的展现数据。零流量也可能是收录/权重问题，但**换赛道是成本最低的解法**。

---

## 三、新词机会清单（按优先级）

### S 级 — 主攻：有增长信号 + 与现有能力契合

| 查询 | 热度 | 趋势 | 理由 |
|---|---:|---:|---|
| **json formatter** | 2 | **Breakout** | 爆发式新词；工具已内置 Format JSON 功能，零开发成本 |
| **compare text differences** | 29 | **+50%** | 中热度 + 高增长，差异对比意图精准，最佳性价比 |
| **compare text files** | 20 | +20% | 文件对比意图明确 |
| **compare text online free** | 6 | +50% | 带 "free"，转化意图强 |
| **compare two text files** | 9 | +20% | 文件对比长尾 |
| **compare text files online** | 3 | +50% | 长尾、增长中 |
| **json compare** | 6 | +20% | JSON 赛道，与 formatter 成组占位 |

### A 级 — 补充：承接长尾

| 查询 | 热度 | 趋势 | 备注 |
|---|---:|---:|---|
| compare two text | 99 | +10% | 热度最高且正增长，注意是 "two text" 而非 "text compare" |
| text compare tool | 17 | +20% | 工具意图词 |
| text file compare | 17 | +4% | 词序变体，可与 compare text files 合并 |
| compare two text online | 8 | +6% | 长尾 |

### B 级 — 可做但不急

| 查询 | 热度 | 趋势 | 备注 |
|---|---:|---:|---|
| compare json | 4 | -20% | 与 json compare 同组，但下滑 |
| online text compare tool | 3 | -10% | 红海尾部 |
| compare 2 text files | 2 | -60% | 明显衰退 |
| compare two lists | 3 | -20% | 列表对比，需新增功能 |

### ❌ 放弃清单

- **头部 6 红海词**：`compare online text` 等（停滞 -2%，新站无 Boyd 切入）
- **12 个教育测验题**：`document theme consists…`、`usb-c is only…`、`what is the function of the chloroplasts` 等——这是教育平台的流量，跟工具站毫无关系
- **9 个品牌词**：`diffchecker`、`beyond compare`、`google docs`、`compare the market`、`textcompare`、`edgenuity`、`readworks` 等
- **9 个无关词**：`prevention`、`caution`、`diverse`、`digital amhara`、`text structure` 等
- **6 个泛 AI 词**：`ai humanizer`、`ai checker`、`text to video ai` 等——热门但需要完全不同的产品形态

---

## 四、建站策略：不新建站，把老站改造成"对比工具类目站"

**核心思路（哥飞式"赢类目页"）：** 不在 `text compare` 主词上死磕，而是用一组**细分场景类目页**承接增长长尾，每个页面吃一个明确意图，内部互链。

| 页面 | 承接词 | 优先级 | 开发量 |
|---|---|---|---|
| `/`（主页） | compare two text / online text compare（守，不主攻） | — | 已有 |
| `/json-diff` | json formatter(Breakout) + json compare + compare json | **P0** | 低（已有 Format JSON） |
| `/compare-text-files` | compare text files / compare two text files / compare text files online | **P0** | 中（文件上传对比，已有拖拽基础） |
| `/text-differences` | compare text differences(+50%) | **P1** | 低（复用现有 diff 引擎） |
| `/text-compare-tool` | text compare tool / text file compare | P1 | 低（内容页 + 工具嵌入） |
| `/compare-two-text` | compare two text(+10%) / compare two text online | P2 | 低（内容页） |

**为什么这样排：**
- `/json-diff` 吃的是唯一 Breakout 词，且工具已有 JSON 格式化能力，改一个页面就能上线——ROI 最高。
- `/compare-text-files` 吃的是一组 +20%~+50% 的文件对比词，现有代码已支持拖拽上传，扩展成"文件 vs 文件"对比页面水到渠成。
- 主站主页保留 `text compare` 词做防守，但**不再投入主要精力**。

**如果一定要全新站：** 只推荐一个方向——**JSON 工具站**（formatter / diff / validator / minify 一组类目页），因为它是数据里唯一的爆发信号，且与你现有技术栈完全复用。其他方向（AI 检测、文本转视频）都需要另起产品，风险高。

---

## 五、风险与验证

- ⚠️ 相对热度 ≠ 绝对搜索量。表格里热度 100 只是"这组里最高"，不代表巨大流量。上线前用 **Google Keyword Planner / Ahrefs** 查绝对月搜索量和 KD（关键词难度）。
- ⚠️ `Breakout` 的 `json formatter` 当前热度仅 2，可能是突发热点也可能是真趋势，建议观察 2–4 周再加大投入。
- ✅ 优先落地 P0 两页（成本低、信号强），用 GSC 观察 6–8 周展现变化，再决定是否铺 P1/P2。
- ✅ 每页只承接**一个主意图 + 2–3 个变体词**，避免 `compare text online` / `online compare text` 这类词序变体互相 cannibalize（自相残杀）。
